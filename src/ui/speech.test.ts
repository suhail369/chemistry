import { describe, expect, it } from 'vitest'
import { toPlain, toSpoken } from './speech'

describe('words for the voice', () => {
  it('says a symbol as letters', () => {
    expect(toSpoken("so it's [Pb].")).toBe("so it's P, B.")
    expect(toPlain("so it's [Pb].")).toBe("so it's Pb.")
  })
  it('says the metal lead like "led", and leaves other words alone', () => {
    expect(toSpoken("Lead's old name. Many car batteries have lead inside.")).toBe("Led's old name. Many car batteries have led inside.")
    expect(toSpoken('A leader is leading.')).toBe('A leader is leading.')
  })
})
