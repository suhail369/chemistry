import { PACKS } from '../content'
import type { PackContent } from '../content/types'
import { readChild, type Child } from '../data/records'
import { addDays, localDay } from '../engine/calendar'
import { allOf } from '../engine/planner'
import { SCHEMA_VERSION, type Session } from '../engine/types'

export interface Family {
  children: Child[]
  sessions: Record<string, Session[]>
}

/** Learned some days ago, then remembered on three later days. */
function learnedPack(pack: PackContent, daysAgo: number, passed: boolean, at: Date): Session[] {
  const items = allOf(pack)
  const session = (after: number, more: (day: string, start: number) => Partial<Session>): Session => {
    const day = addDays(localDay(at), after - daysAgo)
    const start = new Date(`${day}T16:00:00`).getTime()
    return {
      schemaVersion: SCHEMA_VERSION, id: `${pack.id}-${after}`, phase: pack.phase, kind: 'play', deviceId: 'demo', localDay: day, start, end: start + 540_000,
      activeSeconds: 540, completed: true, learned: [], seen: [], answers: [], challenge: null, ...more(day, start),
    }
  }
  const remembered = (after: number, box: number, gap: number) => session(after, (day, start) => ({
    answers: items.map((item, i) => ({ item, task: 'choose', step: 'remember', box, right: true, chose: null, daysSinceSeen: gap, day, at: start + i })),
    challenge: passed && box === 1 ? { pack: pack.id, right: 8, total: 8, passed: true, at: start + 1000 } : null,
  }))
  return [
    session(0, (day, start) => ({ learned: items.map((item, i) => ({ item, day, at: start + i })) })),
    remembered(1, 1, 1), remembered(4, 2, 3), remembered(11, 3, 7),
  ]
}

/** Two invented children: one about to start, and one with the fifth Pack Challenge waiting and the atom workshop open. */
export function sampleFamily(at: Date): Family {
  const createdAt = at.getTime()
  const child = (id: string, more: Partial<Child>) => readChild(id, { createdAt, ...more })
  const settings = { autoRead: false, newPerDay: 3, sounds: true, tryFirst: false, phases: [] } satisfies Child['settings']
  const firstFive = PACKS.filter((p) => p.phase === 'periodic-table').slice(0, 5)
  return {
    children: [
      child('ravi', { name: 'Ravi', colour: 'blue', picture: 'rocket', settings }),
      child('asha', { name: 'Asha', colour: 'orange', picture: 'leaf', createdAt: createdAt + 1, settings: { ...settings, phases: ['inside-the-atom'] } }),
    ],
    sessions: { ravi: [], asha: firstFive.flatMap((p, i) => learnedPack(p, 24 - i * 3, i < 4, at)) },
  }
}
