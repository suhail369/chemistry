import { describe, expect, it } from 'vitest'
import { rebuild } from '../engine/schedule'
import type { Session } from '../engine/types'
import { fileName, makeFile, readFile } from './child-file'
import { readChild } from './records'

const child = readChild('c1', { schemaVersion: 1, name: 'Asha K.', colour: 'red', picture: 'kite', hidden: false, createdAt: 1, settings: { autoRead: true, newPerDay: 2, sounds: false }, tricks: { 'pt.K': ['a'] } })
const session = (id: string, start: number, part: Partial<Session> = {}): Session => ({
  schemaVersion: 1, id, phase: 'periodic-table', kind: 'play', deviceId: 'd', localDay: '2026-12-26', start, end: start + 9, activeSeconds: 61.5, completed: true,
  learned: [{ item: 'pt.H', day: '2026-12-26', at: start }, { item: 'pt.He', day: '2026-12-26', at: start + 1, box: 2 }], seen: [{ item: 'pt.H', day: '2026-12-26', at: start + 2 }],
  answers: [{ item: 'pt.H', task: 'choose', step: 'show', box: 1, right: false, chose: 'pt.He', daysSinceSeen: 0, day: '2026-12-26', at: start + 3 }],
  challenge: { pack: 'pt.pack-1', right: 8, total: 8, passed: true, at: start + 4 }, ...part,
})
const file = () => makeFile(child, [session('s2', 200), session('s1', 100)], new Date(2026, 11, 26, 9))

describe("a copy of one child's data", () => {
  it('comes back exactly as it was saved', () => {
    const back = readFile(JSON.stringify(file(), null, 1))
    expect(back).toEqual(file())
    expect(back.sessions.map((s) => s.id)).toEqual(['s1', 's2'])
    expect(rebuild(back.sessions)).toEqual(rebuild(file().sessions))
  })
  it('has a name that says whose it is and when', () => {
    expect(fileName(file())).toBe('element-tray-asha-k-2026-12-26.json')
    expect(fileName({ ...file(), child: { ...child, name: '***' } })).toBe('element-tray-child-2026-12-26.json')
  })
  it('refuses anything else, and anything damaged', () => {
    const broken = (change: (f: any) => void) => { const f = JSON.parse(JSON.stringify(file())); change(f); return JSON.stringify(f) }
    const bad = ['', 'hello', 'null', '[]', '{}',
      broken((f) => { f.app = 'other' }), broken((f) => { f.fileVersion = 2 }), broken((f) => { f.sessions = {} }), broken((f) => { f.child.name = 7 }),
      broken((f) => { f.child.id = 'a/b' }), broken((f) => { f.child.settings.newPerDay = 9 }), broken((f) => { f.child.settings.phases = 'all' }), broken((f) => { f.sessions[0].id = 'a/b' }),
      broken((f) => { delete f.sessions[1].start }), broken((f) => { f.sessions[0].answers[0].right = 'yes' }), broken((f) => { f.sessions[0].learned[0].day = 'today' }),
      broken((f) => { f.sessions[0].learned[1].box = 5 }), broken((f) => { f.sessions[0].schemaVersion = 99 })]
    for (const text of bad) expect(() => readFile(text), text.slice(0, 60)).toThrow()
  })
  it('remembers which phases were opened, and still reads a copy made before there were any', () => {
    const opened = { ...file(), child: { ...child, settings: { ...child.settings, phases: ['inside-the-atom'] } } }
    expect(readFile(JSON.stringify(opened))).toEqual(opened)
    const old = JSON.parse(JSON.stringify(file()))
    delete old.child.settings.phases
    expect(readFile(JSON.stringify(old)).child.settings.phases).toEqual([])
  })
  it('drops parts it does not know, so nothing extra is ever stored', () => {
    const f = JSON.parse(JSON.stringify(file()))
    f.sessions[0].answers[0].extra = 'x'
    f.child.settings.extra = 'x'
    f.child.settings.phases = ['something-newer']
    expect(readFile(JSON.stringify(f))).toEqual(file())
  })
})
