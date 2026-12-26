import { useSyncExternalStore } from 'react'

/** "[He]" is said as the letters H, E, never as the word "he". The metal lead sounds like "led", never like "leed". */
export const toSpoken = (text: string) => text.replace(/\[([A-Za-z]+)\]/g, (_, symbol: string) => [...symbol.toUpperCase()].join(', ')).replace(/\blead\b/g, 'led').replace(/\bLead\b/g, 'Led')
export const toPlain = (text: string) => text.replace(/\[([A-Za-z]+)\]/g, '$1')

const synth = typeof window !== 'undefined' ? window.speechSynthesis : undefined
let speaking = false
const listeners = new Set<() => void>()
const setSpeaking = (v: boolean) => { speaking = v; listeners.forEach((l) => l()) }

/** Only voices stored on the device, so reading aloud works offline. Indian English first, then British. */
export function pickVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | undefined {
  const local = voices.filter((v) => v.localService && /^en[-_]/i.test(v.lang))
  const rank = (v: SpeechSynthesisVoice) => {
    const lang = v.lang.replace('_', '-').toLowerCase()
    const novelty = /grandma|grandpa|rocko|shelley|sandy|flo|eddy|reed|bubbles|zarvox|whisper|trinoids|jester|organ|bells|boing|cellos|bad news|good news|wobble|superstar|albert|fred|junior|kathy|ralph/i.test(v.name) ? 10 : 0
    return novelty + (lang === 'en-in' ? 0 : lang === 'en-gb' ? 1 : lang === 'en-au' ? 2 : 3)
  }
  return local.sort((a, b) => rank(a) - rank(b))[0]
}
export const currentVoice = () => (synth ? pickVoice(synth.getVoices()) : undefined)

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
    u.rate = 0.88
    return u
  })
  const last = parts.at(-1)
  if (!last) return
  parts[0].onstart = () => setSpeaking(true)
  last.onend = last.onerror = () => setSpeaking(false)
  parts.forEach((u) => synth.speak(u))
}

export const useSpeaking = () => useSyncExternalStore((l) => { listeners.add(l); return () => { listeners.delete(l) } }, () => speaking)
export const useVoice = () => useSyncExternalStore((l) => { synth?.addEventListener('voiceschanged', l); return () => synth?.removeEventListener('voiceschanged', l) }, () => currentVoice()?.voiceURI ?? null)
