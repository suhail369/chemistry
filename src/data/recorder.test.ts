import { describe, expect, it } from 'vitest'
import { rebuild } from '../engine/schedule'
import type { Session } from '../engine/types'
import { readChild, readSession } from './records'
import { IDLE_SECONDS, SessionRecorder } from './recorder'

/** A pretend database that keeps each child's sessions apart, as the real one does. */
function setup(start = new Date(2026, 11, 26, 16, 0)) {
  let time = start.getTime()
  const saved: Record<string, Map<string, Session>> = {}
  const open = (childId: string, deviceId = 'ipad', others = () => [...(saved[childId]?.values() ?? [])]) =>
    new SessionRecorder({
      phase: 'periodic-table', kind: 'play', deviceId, now: () => new Date(time), others,
      save: (s) => (saved[childId] ??= new Map()).set(s.id, structuredClone(s)),
    })
  return { open, saved, wait: (s: number) => { time += s * 1000 }, list: (id: string) => [...(saved[id]?.values() ?? [])] }
}
const right = (item: string) => [{ item, right: true, chose: null }]

describe('recording a session', () => {
  it('saves after every answer, so closing the tab loses nothing', () => {
    const t = setup()
    const r = t.open('one')
    r.learned('pt.H')
    expect(t.list('one')[0].learned).toHaveLength(1)
    r.answered(right('pt.H'), 'match', 'show')
    expect(t.list('one')[0].answers).toHaveLength(1)
    expect(t.list('one')[0].completed).toBe(false)
  })

  it('never mixes children, even when one leaves in the middle', () => {
    const t = setup()
    const first = t.open('one')
    first.learned('pt.H')
    first.leave()
    const second = t.open('two')
    second.learned('pt.He')
    first.answered(right('pt.H'), 'match', 'show') // A late tap after switching.
    second.finish()
    expect(Object.keys(rebuild(t.list('one')))).toEqual(['pt.H'])
    expect(Object.keys(rebuild(t.list('two')))).toEqual(['pt.He'])
    expect(t.list('one')[0].answers).toHaveLength(0)
    expect([t.list('one')[0].completed, t.list('two')[0].completed]).toEqual([false, true])
  })

  it('leaves no trace when a child opens a session and does nothing', () => {
    const t = setup()
    t.open('one').leave()
    expect(t.list('one')).toEqual([])
  })

  it('counts only active time', () => {
    const t = setup()
    const r = t.open('one')
    t.wait(10); r.touch()
    t.wait(600); r.touch() // Ten minutes away from the screen.
    r.learned('pt.H')
    expect(t.list('one')[0].activeSeconds).toBe(10 + IDLE_SECONDS)
  })

  it('uses the right day for each answer when a session runs past midnight', () => {
    const t = setup(new Date(2026, 11, 26, 23, 59, 30))
    const r = t.open('one')
    r.learned('pt.H')
    t.wait(60)
    r.learned('pt.He')
    expect(t.list('one')[0].learned.map((m) => m.day)).toEqual(['2026-12-26', '2026-12-27'])
  })

  it('records how long ago each element was last seen', () => {
    const t = setup()
    t.open('one').learned('pt.H')
    t.wait(17 * 86400)
    t.open('one').answered(right('pt.H'), 'choose', 'remember')
    expect(t.list('one')[1].answers[0].daysSinceSeen).toBe(17)
  })

  it('merges two devices that were apart, without counting anything twice', () => {
    const t = setup()
    t.open('one', 'ipad').learned('pt.H')
    t.wait(86400)
    const before = t.list('one')
    t.open('one', 'ipad', () => before).answered(right('pt.H'), 'choose', 'remember')
    t.wait(60)
    t.open('one', 'laptop', () => before).answered(right('pt.H'), 'choose', 'remember')
    const p = rebuild(t.list('one'))['pt.H']
    expect([t.list('one').length, p.box, p.answersApplied]).toEqual([3, 2, 2])
  })
})

describe('old or odd records', () => {
  it('fills gaps safely', () => {
    expect(readSession('x', {})).toMatchObject({ id: 'x', schemaVersion: 1, learned: [], answers: [] })
    expect(readChild('c', { name: 'Asha', settings: { autoRead: true } }).settings).toEqual({ autoRead: true, newPerDay: 3, sounds: true, tryFirst: false, phases: [] })
  })
})
