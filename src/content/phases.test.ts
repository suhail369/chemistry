import { describe, expect, it } from 'vitest'
import { PACKS, packsFor } from './index'
import type { PackContent } from './types'

const pack = (id: string, phase: string) => ({ id, phase }) as PackContent
const all = [pack('a', 'periodic-table'), pack('b', 'periodic-table'), pack('c', 'inside-the-atom'), pack('d', 'something-later')]
const ids = (phases: string[]) => packsFor(phases, all).map((p) => p.id)

describe('phases', () => {
  it('always has the first phase, and others only when a parent has opened them', () => {
    expect(ids([])).toEqual(['a', 'b'])
    expect(ids(['inside-the-atom'])).toEqual(['a', 'b', 'c'])
    expect(ids(['not-on-this-site'])).toEqual(['a', 'b'])
  })
  it('has the six packs of Phase 1 in order today, and nothing else', () => {
    expect(PACKS.map((p) => [p.phase, p.order])).toEqual([1, 2, 3, 4, 5, 6].map((n) => ['periodic-table', n]))
    expect(packsFor(['inside-the-atom'])).toEqual(PACKS)
  })
})
