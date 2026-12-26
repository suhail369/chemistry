import { EmailAuthProvider, onAuthStateChanged, reauthenticateWithCredential, signInWithEmailAndPassword, signOut, updatePassword } from 'firebase/auth'
import { doc, getDoc } from 'firebase/firestore'
import { firebase, FAMILY_LOGIN, isConfigured } from './firebase'
import { now } from './clock'

export const PIN_LENGTH = 8
const MAX_TRIES = 5
const WAIT_SECONDS = 60
const TRIES_KEY = 'element-tray:pin-tries'
const COPY_KEY = 'element-tray:pin-check'

export type PinError = 'wrong' | 'wait' | 'tooMany' | 'offline' | 'needsInternet' | 'easy' | 'different' | 'noAccess' | 'setup' | 'other'
export type PinResult = { ok: true } | { ok: false; error: PinError; seconds?: number }

// ---- Slowing down guesses on this device ----

interface Tries { count: number; until: number }
const readTries = (): Tries => {
  try { return { count: 0, until: 0, ...JSON.parse(localStorage.getItem(TRIES_KEY) ?? '{}') } } catch { return { count: 0, until: 0 } }
}
export function waitSeconds(at = now().getTime()): number {
  return Math.max(0, Math.ceil((readTries().until - at) / 1000))
}
export function countWrongTry(at = now().getTime()) {
  const count = readTries().count + 1
  localStorage.setItem(TRIES_KEY, JSON.stringify(count >= MAX_TRIES ? { count: 0, until: at + WAIT_SECONDS * 1000 } : { count, until: 0 }))
}
const clearTries = () => localStorage.removeItem(TRIES_KEY)

// ---- A scrambled copy for opening the parent section without internet ----

const hex = (bytes: ArrayBuffer | Uint8Array) => [...new Uint8Array(bytes as ArrayBuffer)].map((b) => b.toString(16).padStart(2, '0')).join('')
async function scramble(pin: string, salt: string) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(pin), 'PBKDF2', false, ['deriveBits'])
  return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode(salt), iterations: 600_000 }, key, 256))
}
async function keepCopy(pin: string) {
  if (!crypto.subtle) return
  const salt = hex(crypto.getRandomValues(new Uint8Array(16)))
  localStorage.setItem(COPY_KEY, JSON.stringify({ salt, hash: await scramble(pin, salt) }))
}
async function matchesCopy(pin: string): Promise<boolean | null> {
  const saved = localStorage.getItem(COPY_KEY)
  if (!saved || !crypto.subtle) return null
  const { salt, hash } = JSON.parse(saved)
  return (await scramble(pin, salt)) === hash
}

// ---- Entering ----

const codeOf = (e: unknown) => (e as { code?: string })?.code ?? ''
const isOffline = (code: string) => code === 'auth/network-request-failed' || code === 'unavailable'

async function attempt(check: () => Promise<unknown>, pin: string): Promise<PinResult> {
  if (!isConfigured) return { ok: false, error: 'setup' }
  const seconds = waitSeconds()
  if (seconds) return { ok: false, error: 'wait', seconds }
  try {
    await check()
  } catch (e) {
    const code = codeOf(e)
    if (code === 'auth/too-many-requests') return { ok: false, error: 'tooMany' }
    if (isOffline(code)) return { ok: false, error: 'offline' }
    if (!['auth/invalid-credential', 'auth/wrong-password', 'auth/user-not-found', 'auth/invalid-login-credentials'].includes(code)) return { ok: false, error: 'other' }
    countWrongTry()
    const wait = waitSeconds()
    return wait ? { ok: false, error: 'wait', seconds: wait } : { ok: false, error: 'wrong' }
  }
  clearTries()
  await keepCopy(pin)
  return { ok: true }
}

/** First time on a device. Google's servers check the PIN. */
export const enterPin = (pin: string) => attempt(() => signInWithEmailAndPassword(firebase().auth, FAMILY_LOGIN, pin), pin)

const askServer = (pin: string) => {
  const user = firebase().auth.currentUser!
  return attempt(() => reauthenticateWithCredential(user, EmailAuthProvider.credential(FAMILY_LOGIN, pin)), pin)
}

/**
 * Before deleting, resetting, restoring or changing the PIN. Only Google's servers can say yes,
 * and the security rules then allow it for 5 minutes.
 */
export async function confirmPin(pin: string): Promise<PinResult> {
  if (!firebase().auth.currentUser) return { ok: false, error: 'other' }
  const result = await askServer(pin)
  return !result.ok && result.error === 'offline' ? { ok: false, error: 'needsInternet' } : result
}

/** 11111111 or 12345678 would be the first things a child tries. */
export const isEasyPin = (pin: string) => {
  const steps = [...pin].slice(1).map((d, i) => Number(d) - Number(pin[i]))
  return new Set(steps).size === 1 && Math.abs(steps[0]) <= 1
}

/** Straight after confirmPin. Other devices ask for the new PIN within about an hour. */
export async function changePin(pin: string): Promise<PinResult> {
  try {
    await updatePassword(firebase().auth.currentUser!, pin)
  } catch (e) {
    return { ok: false, error: isOffline(codeOf(e)) ? 'needsInternet' : 'other' }
  }
  await keepCopy(pin)
  return { ok: true }
}

/** Opening the parent section. Uses this device's scrambled copy only when there is no internet. */
export async function checkPin(pin: string): Promise<PinResult> {
  if (!firebase().auth.currentUser) return { ok: false, error: 'other' }
  const result = await askServer(pin)
  if (result.ok || result.error !== 'offline') return result
  const matches = await matchesCopy(pin)
  if (matches === null) return result
  if (matches) { clearTries(); return { ok: true } }
  countWrongTry()
  const wait = waitSeconds()
  return wait ? { ok: false, error: 'wait', seconds: wait } : { ok: false, error: 'wrong' }
}

export const lockDevice = () => signOut(firebase().auth)

// ---- Which family this login opens ----

export type Access = { state: 'loading' } | { state: 'locked' } | { state: 'noAccess' } | { state: 'open'; familyId: string }

export function watchAccess(show: (a: Access) => void): () => void {
  if (!isConfigured) { show({ state: 'locked' }); return () => {} }
  const { auth, db } = firebase()
  return onAuthStateChanged(auth, async (user) => {
    if (!user) return show({ state: 'locked' })
    const key = `element-tray:family:${user.uid}`
    try {
      const familyId = (await getDoc(doc(db, 'access', user.uid))).data()?.familyId
      if (typeof familyId !== 'string') return show({ state: 'noAccess' })
      localStorage.setItem(key, familyId)
      show({ state: 'open', familyId })
    } catch (e) {
      // Offline on a device that was opened before.
      const known = localStorage.getItem(key)
      show(known && codeOf(e) !== 'permission-denied' ? { state: 'open', familyId: known } : { state: 'noAccess' })
    }
  })
}
