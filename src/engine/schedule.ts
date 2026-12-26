import { addDays, daysBetween, type Day } from './calendar'
import { SCHEMA_VERSION, type Answer, type ItemId, type Moment, type Progress, type ProgressMap, type Session, type Stage } from './types'

export const GAP_DAYS = { 1: 1, 2: 3, 3: 7, 4: 16, 5: 35 } as const
export const LONG_TERM_GAP = 60

export const isDue = (p: Progress, today: Day) => p.nextReview <= today

/** Waiting out a 16-day or longer gap. Showing it early would spoil the measure. */
export const isWaiting = (p: Progress, today: Day) => p.box >= 4 && p.nextReview > today

export function stageOf(p: Progress | undefined): Stage {
  if (!p) return 'new'
  if (p.longTerm) return 'longTerm'
  return p.box >= 4 ? 'strong' : 'learning'
}

export const daysSinceSeen = (p: Progress | undefined, today: Day) => (p ? daysBetween(p.lastSeen, today) : null)

/** The start of an item's name says which phase it belongs to. A session can mix phases, so it cannot say. */
const PHASE_OF: Record<string, string> = { pt: 'periodic-table', in: 'inside-the-atom' }

function learn(p: Progress | undefined, m: Moment, sessionPhase: string): Progress {
  if (p) return { ...p, lastSeen: m.day }
  const box = m.box ?? 1
  return {
    schemaVersion: SCHEMA_VERSION, phase: PHASE_OF[m.item.split('.')[0]] ?? sessionPhase, item: m.item, box, longTerm: false,
    nextReview: addDays(m.day, GAP_DAYS[box]), lastAnswered: null, lastSeen: m.day,
    missedOn: null, timesMissed: 0, answersApplied: 0,
  }
}

function answer(p: Progress, a: Answer): Progress {
  const next: Progress = { ...p, lastAnswered: a.day, lastSeen: a.day, answersApplied: p.answersApplied + 1 }
  if (a.step === 'practice') return next
  if (!a.right) {
    next.timesMissed += 1
    next.missedOn = a.day
    if (a.step !== 'show' && a.step !== 'try') Object.assign(next, { box: 1, longTerm: false, nextReview: addDays(a.day, GAP_DAYS[1]) })
    return next
  }
  // A second correct review on the same day, perhaps on another device, is not due, so it moves nothing.
  if (a.step === 'remember' && isDue(p, a.day)) {
    if (p.box === 5) {
      next.longTerm = true
      next.nextReview = addDays(a.day, LONG_TERM_GAP)
    } else {
      next.box = (p.box + 1) as Progress['box']
      next.nextReview = addDays(a.day, GAP_DAYS[next.box])
    }
  }
  return next
}

/** Sessions are the diary. This replays them in time order, whichever device wrote them. */
export function rebuild(sessions: Session[]): ProgressMap {
  type Entry = { at: number; order: number; run: (map: ProgressMap) => void }
  const entries: Entry[] = []
  const seenIds = new Set<string>()
  for (const s of sessions) {
    if (seenIds.has(s.id)) continue
    seenIds.add(s.id)
    for (const m of s.learned) entries.push({ at: m.at, order: 0, run: (map) => { map[m.item] = learn(map[m.item], m, s.phase) } })
    for (const a of s.answers) entries.push({ at: a.at, order: 1, run: (map) => { const p = map[a.item]; if (p) map[a.item] = answer(p, a) } })
    for (const m of s.seen) entries.push({ at: m.at, order: 2, run: (map) => { const p = map[m.item]; if (p) map[m.item] = { ...p, lastSeen: m.day } } })
  }
  entries.sort((a, b) => a.at - b.at || a.order - b.order)
  const map: ProgressMap = {}
  for (const e of entries) e.run(map)
  return map
}

export const passedPacks = (sessions: Session[]): string[] =>
  [...new Set(sessions.flatMap((s) => (s.challenge?.passed ? [s.challenge.pack] : [])))]

/** Missed items first, then the most overdue. */
export function dueItems(progress: ProgressMap, today: Day): ItemId[] {
  const recentMiss = (p: Progress) => (p.box === 1 && p.missedOn ? 0 : 1)
  return Object.values(progress)
    .filter((p) => isDue(p, today))
    .sort((a, b) => recentMiss(a) - recentMiss(b) || a.nextReview.localeCompare(b.nextReview))
    .map((p) => p.item)
}
