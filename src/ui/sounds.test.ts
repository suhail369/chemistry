import { expect, it } from 'vitest'
import { FAMILIES } from '../content'
import { familyStep, noteAt, SOUNDS, type Note } from './sounds'

const KIN = [...FAMILIES, 'unknown'] as const
const ends = (notes: readonly Note[]) => Math.max(...notes.map(([after, , lasts]) => after + lasts))
const loudest = (notes: readonly Note[]) => Math.max(...notes.map((n) => n[3]))

it('every sound is under one second and soft', () => {
  for (const notes of Object.values(SOUNDS)) {
    expect(ends(notes)).toBeLessThan(1000)
    expect(loudest(notes)).toBeLessThan(0.2)
  }
})
it('every family has its own note, short and quieter than any other sound', () => {
  const notes = KIN.map((f) => noteAt(familyStep(f)))
  expect(new Set(notes.map((n) => n[1])).size).toBe(KIN.length)
  for (const n of notes) {
    expect(n[1]).toBeGreaterThan(0)
    expect(ends([n])).toBeLessThanOrEqual(100)
    expect(n[3]).toBeLessThan(Math.min(...Object.values(SOUNDS).map(loudest)))
  }
})
