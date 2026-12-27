import { useSyncExternalStore } from 'react'

/** "[He]" is said as the letters H, E, never as the word "he". The metal lead sounds like "led", never like "leed". */
export const toSpoken = (text: string) => text.replace(/\[([A-Za-z]+)\]/g, (_, symbol: string) => [...symbol.toUpperCase()].join(', ')).replace(/\blead\b/g, 'led').replace(/\bLead\b/g, 'Led')
export const toPlain = (text: string) => text.replace(/\[([A-Za-z]+)\]/g, '$1')

const synth = typeof window !== 'undefined' ? window.speechSynthesis : undefined
let speaking = false
const listeners = new Set<() => void>()
const setSpeaking = (v: boolean) => { speaking = v; listeners.forEach((l) => l()) }

/** Joke voices, and robotic ones that are hard to follow. Never offered, and used only when a device has nothing else. */
const NOVELTY = /\b(grandma|grandpa|rocko|shelley|sandy|flo|eddy|reed|bubbles|zarvox|whisper|trinoids|jester|organ|bells|boing|cellos|bad news|good news|wobble|superstar|albert|fred|junior|kathy|ralph|bahh|hysterical|deranged)\b/i
const langOf = (v: SpeechSynthesisVoice) => v.lang.replace('_', '-').toLowerCase()
const rank = (v: SpeechSynthesisVoice) => {
  const place = ['en-in', 'en-gb', 'en-au'].indexOf(langOf(v))
  return (NOVELTY.test(v.name) ? 10 : 0) + (place < 0 ? 3 : place)
}
/** Only voices stored on the device, so reading aloud works offline. Indian English first, then British. */
const usable = (voices: SpeechSynthesisVoice[]) => voices.filter((v) => v.localService && /^en([-_]|$)/i.test(v.lang)).sort((a, b) => rank(a) - rank(b))

/** "Daniel (English (UK))" is just "Daniel". The accent is shown beside it. */
export const voiceName = (v: SpeechSynthesisVoice) => v.name.replace(/\s*(\(|- )English\b.*$/i, '') || v.name
/** Its country, for example "GB". Empty when the device does not say. */
export const voiceCountry = (v: SpeechSynthesisVoice) => /-([a-z]{2})\b/.exec(langOf(v))?.[1].toUpperCase() ?? ''

/** The voices a parent can choose from. A device can list the same voice twice. */
export function voiceChoices(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice[] {
  const seen = new Set<string>()
  return usable(voices).filter((v) => {
    const key = `${voiceName(v)}|${voiceCountry(v)}`
    return !NOVELTY.test(v.name) && !seen.has(key) && seen.add(key)
  })
}

export const SPEEDS = { slow: 0.7, normal: 0.88, fast: 1.05 } as const
export type Speed = keyof typeof SPEEDS
/** `voice` is null when the site chooses. */
export interface VoiceSettings { voice: string | null; speed: Speed }

/** The voice a parent chose, if this device still has it. Otherwise the best one for the site. */
export const pickVoice = (voices: SpeechSynthesisVoice[], chosen: string | null = null): SpeechSynthesisVoice | undefined => {
  const all = usable(voices)
  return all.find((v) => v.voiceURI === chosen) ?? all[0]
}

// Kept on the device and not with the child, because every device has different voices.
const KEY = 'element-tray:voice'
export function readVoiceSettings(saved: string | null): VoiceSettings {
  try {
    const { voice, speed } = JSON.parse(saved ?? '{}') as Partial<VoiceSettings>
    return { voice: typeof voice === 'string' ? voice : null, speed: speed && Object.hasOwn(SPEEDS, speed) ? speed : 'normal' }
  } catch { return { voice: null, speed: 'normal' } }
}
const stored = () => { try { return localStorage.getItem(KEY) } catch { return null } }
let settings = readVoiceSettings(stored())
const settingsListeners = new Set<() => void>()
export function setVoiceSettings(change: Partial<VoiceSettings>) {
  settings = { ...settings, ...change }
  try { localStorage.setItem(KEY, JSON.stringify(settings)) } catch { /* Full or blocked. It lasts until the page closes. */ }
  settingsListeners.forEach((l) => l())
}
export const useVoiceSettings = () => useSyncExternalStore((l) => { settingsListeners.add(l); return () => { settingsListeners.delete(l) } }, () => settings)

export const allVoices = () => synth?.getVoices() ?? []
export const currentVoice = () => pickVoice(allVoices(), settings.voice)

/** A short sound is playing. The voice waits for it to end, so the two never overlap. */
let quietUntil = 0
let waiting: ReturnType<typeof setTimeout> | undefined
export const holdVoice = (ms: number) => { quietUntil = Math.max(quietUntil, performance.now() + ms) }
export const isSpeaking = () => speaking || !!synth?.speaking || !!synth?.pending

export function stopSpeaking() {
  clearTimeout(waiting)
  synth?.cancel()
  if (speaking) setSpeaking(false)
}

/** Reads a list of sentences, one after another. A new call always replaces the old one. */
export function speak(sentences: string[]) {
  if (!synth) return
  clearTimeout(waiting)
  synth.cancel()
  const wait = quietUntil - performance.now()
  if (wait > 0) { waiting = setTimeout(() => speak(sentences), wait); return }
  const voice = currentVoice()
  const parts = sentences.map((s) => {
    const u = new SpeechSynthesisUtterance(toSpoken(s))
    if (voice) u.voice = voice
    u.lang = voice?.lang ?? 'en-GB'
    u.rate = SPEEDS[settings.speed]
    return u
  })
  const last = parts.at(-1)
  if (!last) return
  parts[0].onstart = () => setSpeaking(true)
  last.onend = last.onerror = () => setSpeaking(false)
  parts.forEach((u) => synth.speak(u))
}

export const useSpeaking = () => useSyncExternalStore((l) => { listeners.add(l); return () => { listeners.delete(l) } }, () => speaking)
/** The voice in use. It changes when the device finishes loading its voices, or a parent chooses another. */
export const useVoice = () => useSyncExternalStore((l) => {
  synth?.addEventListener('voiceschanged', l)
  settingsListeners.add(l)
  return () => { synth?.removeEventListener('voiceschanged', l); settingsListeners.delete(l) }
}, () => currentVoice()?.voiceURI ?? null)
