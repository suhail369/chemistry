import { FAMILIES, type Family } from '../content'
import { holdVoice, isSpeaking, stopSpeaking } from './speech'

/** One tap on an enamel tile: starts after (ms), pitch (Hz), lasts (ms), loudness (0 to 1). */
export type Note = readonly [after: number, pitch: number, lasts: number, loud: number]

/**
 * Every sound tells the child something, and is soft and under one second.
 * A wrong answer is silent, and so are ordinary taps and page changes.
 * The browser makes the notes itself, so there are no files to load and they work offline.
 */
export const SOUNDS = {
  /** Something dropped into its place: a tile, a letter or a proton. */
  place: [[0, 294, 90, 0.16], [0, 440, 60, 0.06]],
  /** The right answer. It starts late, so it follows the click of a tile. */
  right: [[90, 784, 220, 0.09], [190, 1175, 330, 0.08]],
  /** A session ends with an element remembered. */
  earned: [[0, 659, 250, 0.09], [120, 784, 250, 0.09], [240, 1047, 500, 0.09]],
  /** A new pack opens. */
  opened: [[0, 523, 300, 0.09], [110, 659, 300, 0.09], [220, 784, 300, 0.09], [330, 1047, 560, 0.1]],
} as const satisfies Record<string, readonly Note[]>

/** Five-note scale: any two notes sound well together, so sweeping across the table is never harsh. */
const SCALE = [440, 523, 587, 659, 784, 880, 1047, 1175, 1319, 1568]

/** A step on the scale, from 0 to 9. Null is one low note, for "nobody knows yet". */
export function noteAt(step: number | null): Note {
  const pitch = step === null ? 392 : SCALE[step]
  // High notes sound louder to the ear, so they are played more softly.
  return [0, pitch, 90, 0.05 * Math.sqrt(440 / Math.max(pitch, 440))]
}

/** Each family has its own note, so the sound says the same thing as the colour. */
export const familyStep = (family: Family | 'unknown') => (family === 'unknown' ? null : FAMILIES.indexOf(family))

/** A soft tap with a short ring above it, like a fingernail on enamel. Returns when it ends, in ms. */
export function ring(ctx: BaseAudioContext, notes: readonly Note[]): number {
  for (const [after, pitch, lasts, loud] of notes) {
    for (const [times, part, share] of [[1, loud, 1], [2.76, loud * 0.22, 0.35]]) {
      const at = ctx.currentTime + after / 1000
      const end = at + (lasts * share) / 1000
      const tone = ctx.createOscillator()
      const level = ctx.createGain()
      tone.frequency.value = pitch * times
      level.gain.setValueAtTime(0, at)
      level.gain.linearRampToValueAtTime(part, at + 0.003)
      level.gain.exponentialRampToValueAtTime(0.0001, end)
      tone.connect(level).connect(ctx.destination)
      tone.start(at)
      tone.stop(end)
    }
  }
  return Math.max(...notes.map(([after, , lasts]) => after + lasts))
}

let on = false
let ctx: AudioContext | undefined
let lastTile = 0

/** Browsers allow sound only after a tap, a click or a key. iPads also pause it when the app is left. */
function wake() {
  if (!on || typeof AudioContext === 'undefined') return
  ctx ??= new AudioContext()
  if (ctx.state !== 'running') ctx.resume().catch(() => {})
}
if (typeof window !== 'undefined') for (const e of ['pointerdown', 'touchend', 'click', 'keydown']) window.addEventListener(e, wake, { capture: true, passive: true })

/** Follows the choice of the child who is playing. Nobody playing means no sounds. */
export const allowSounds = (allowed: boolean) => { on = allowed }

export function play(name: keyof typeof SOUNDS) {
  if (!on || !ctx) return
  // A click is not worth interrupting a sentence for. Good news is: the voice stops, then goes on after it.
  if (name === 'place') { if (isSpeaking()) return } else stopSpeaking()
  holdVoice(ring(ctx, SOUNDS[name]))
}

/** A mouse moving over a tile, a finger tapping it, or the arrow keys reaching it. */
export function playStep(step: number | null) {
  const now = performance.now()
  if (!on || ctx?.state !== 'running' || isSpeaking() || now - lastTile < 40) return
  lastTile = now
  holdVoice(ring(ctx, [noteAt(step)]))
}

/** Put on tiles and their key. Everything of one colour shares one note. */
export const tileSound = (step: number | null) => ({
  onPointerEnter: (e: { pointerType: string }) => { if (e.pointerType === 'mouse') playStep(step) },
  onPointerUp: (e: { pointerType: string }) => { if (e.pointerType !== 'mouse') playStep(step) },
  onFocus: (e: { currentTarget: Element }) => { if (e.currentTarget.matches(':focus-visible')) playStep(step) },
})
