import { describe, expect, it } from 'vitest'
import elements from './elements.json'

describe('element data', () => {
  it('has 118 elements with unique numbers, symbols, names and places', () => {
    expect(elements).toHaveLength(118)
    expect(elements.map((e) => e.number)).toEqual(Array.from({ length: 118 }, (_, i) => i + 1))
    for (const key of ['symbol', 'name'] as const) expect(new Set(elements.map((e) => e[key])).size).toBe(118)
    expect(new Set(elements.map((e) => `${e.row},${e.col}`)).size).toBe(118)
  })
  it('has no empty name or symbol', () => {
    for (const e of elements) expect(e.symbol && e.name && e.row && e.col, e.symbol).toBeTruthy()
  })
  it('puts well-known elements in the right place', () => {
    const at = (s: string) => { const e = elements.find((x) => x.symbol === s)!; return [e.row, e.col] }
    expect(at('H')).toEqual([1, 1]); expect(at('He')).toEqual([1, 18]); expect(at('B')).toEqual([2, 13])
    expect(at('Ne')).toEqual([2, 18]); expect(at('Fe')).toEqual([4, 8]); expect(at('Ba')).toEqual([6, 2])
    expect(at('La')).toEqual([9, 3]); expect(at('Lu')).toEqual([9, 17]); expect(at('Hf')).toEqual([6, 4])
    expect(at('Au')).toEqual([6, 11]); expect(at('Lr')).toEqual([10, 17]); expect(at('Og')).toEqual([7, 18])
  })
  it('gives each element the family that PubChem and the columns agree on', () => {
    const of = (family: string | null) => elements.filter((e) => e.family === family)
    const symbols = (family: string) => of(family).map((e) => e.symbol).join(' ')
    expect(symbols('fizzers')).toBe('Li Na K Rb Cs Fr') // Hydrogen sits above them, but is not one.
    expect(symbols('earth')).toBe('Be Mg Ca Sr Ba Ra')
    expect(symbols('grabbers')).toBe('F Cl Br I At')
    expect(symbols('loners')).toBe('He Ne Ar Kr Xe Rn')
    expect(symbols('nonmetals')).toBe('H C N O P S Se')
    expect(symbols('almost')).toBe('B Si Ge As Sb Te Po')
    expect(symbols('other')).toBe('Al Ga In Sn Tl Pb Bi')
    expect(of('middle')).toHaveLength(29)
    expect(of('middle').every((e) => e.col >= 3 && e.col <= 12)).toBe(true)
    expect(of('top')).toEqual(elements.filter((e) => e.row === 9))
    expect(of('bottom')).toEqual(elements.filter((e) => e.row === 10))
    expect(of(null).map((e) => e.number)).toEqual(Array.from({ length: 15 }, (_, i) => 104 + i))
    for (const e of elements) if (e.kind) expect(e.kind === 'metal', e.symbol).toBe(['fizzers', 'earth', 'middle', 'other', 'top', 'bottom'].includes(e.family!))
  })
  it('claims no state for elements that nobody has measured', () => {
    expect(elements.filter((e) => e.state === null)).toHaveLength(21)
    expect(elements.filter((e) => e.state === 'liquid').map((e) => e.symbol)).toEqual(['Br', 'Hg'])
  })
})
