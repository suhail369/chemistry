import { describe, expect, it } from 'vitest'
import { bySymbol, ELEMENTS, stateAt, type Element } from '..'
import { placeNames } from '../../art/places'
import { SOURCES } from '../sources'
import { celsiusAt, HEAT_NOTES, heatNote, LAST, PLACES, ROOM, STEPS } from './heat'

const steps = Array.from({ length: LAST + 1 }, (_, i) => i)
const el = (symbol: string) => bySymbol(symbol)!
const count = (celsius: number) => {
  const all = ELEMENTS.map((e) => stateAt(e, celsius) ?? 'unknown')
  return { solid: all.filter((s) => s === 'solid').length, liquid: all.filter((s) => s === 'liquid').length, gas: all.filter((s) => s === 'gas').length, unknown: all.filter((s) => s === 'unknown').length }
}

describe('solid, liquid or gas', () => {
  it('agrees with PubChem in a normal room, for every element', () => {
    expect(celsiusAt(ROOM)).toBe(25)
    expect(ELEMENTS.filter((e) => stateAt(e, 25) !== e.state).map((e) => e.symbol)).toEqual([])
  })
  it('only ever goes from solid to liquid to gas as it gets hotter, and never back', () => {
    const order = ['solid', 'liquid', 'gas']
    for (const e of ELEMENTS) {
      const path = steps.map((s) => stateAt(e, celsiusAt(s))).filter(Boolean).map((s) => order.indexOf(s!))
      expect(path, e.symbol).toEqual([...path].sort())
    }
  })
  it('is honest about the odd ones', () => {
    const states = (symbol: string) => new Set(steps.map((s) => stateAt(el(symbol), celsiusAt(s))))
    expect(states('He')).toEqual(new Set(['liquid', 'gas'])) // Never freezes at normal pressure.
    expect(states('C')).toEqual(new Set(['solid', 'gas'])) // Never melts at normal pressure.
    expect(states('As')).toEqual(new Set(['solid', 'gas']))
    expect(ELEMENTS.filter((e) => e.odd).map((e) => e.symbol)).toEqual(['He', 'C', 'As'])
  })
  it('says nobody knows, instead of using a predicted or disputed number', () => {
    const never = ELEMENTS.filter((e) => steps.every((s) => stateAt(e, celsiusAt(s)) === null)).map((e) => e.number)
    expect(never).toEqual([85, 87, 100, 101, 102, 103, ...Array.from({ length: 15 }, (_, i) => 104 + i)])
    // Known until they melt. When they boil is not known, or not agreed.
    expect(ELEMENTS.filter((e) => e.state && e.boils === null).map((e) => e.symbol)).toEqual(['Ra', 'Pa', 'Am', 'Bk', 'Cf', 'Es'])
  })
})

describe('the hot and cold slider', () => {
  it('stops exactly on every place, and always gets hotter to the right', () => {
    expect(PLACES.map((_, i) => celsiusAt(i * STEPS))).toEqual(PLACES.map((p) => p.celsius))
    for (const s of steps.slice(1)) expect(celsiusAt(s)).toBeGreaterThan(celsiusAt(s - 1))
    expect(PLACES.map((p) => p.art)).toEqual(placeNames)
  })
  it('never shows a sentence that the tiles do not agree with', () => {
    const used = new Set(steps.map((s) => heatNote(celsiusAt(s))))
    expect(used.size).toBe(HEAT_NOTES.length)
    for (const s of steps) for (const [symbol, must] of Object.entries(heatNote(celsiusAt(s)).about)) {
      const now = stateAt(el(symbol), celsiusAt(s))
      if (must.startsWith('not ')) { expect(now, `${symbol} at ${celsiusAt(s)}`).toBeTruthy(); expect(now).not.toBe(must.slice(4)) }
      else expect(now, `${symbol} at ${celsiusAt(s)}`).toBe(must)
    }
  })
  it('says "most" and "almost everything" only when that is so', () => {
    for (const s of steps) {
      const c = celsiusAt(s), { solid, liquid, gas } = count(c), text = heatNote(c).line.text
      if (text.includes('most elements are solid')) expect(solid).toBeGreaterThan(118 / 2)
      if (text.includes('Almost everything')) expect(gas / (solid + liquid + gas)).toBeGreaterThan(0.95)
    }
    expect(ELEMENTS.filter((e) => e.kind === 'metal').length).toBeGreaterThan(118 / 2)
  })
  it('uses short sentences, each with a known source', () => {
    for (const { line } of HEAT_NOTES) {
      expect(line.text.split(/\s+/).length, line.text).toBeLessThanOrEqual(10)
      expect(SOURCES[line.source!], line.text).toBeTruthy()
    }
    for (const p of PLACES) expect(SOURCES[p.source], p.name).toBeTruthy()
  })
  it('names the metals it calls metals', () => {
    const called: Element[] = ['Hg', 'Ga', 'Na'].map(el)
    for (const e of called) expect(e.kind).toBe('metal')
  })
})
