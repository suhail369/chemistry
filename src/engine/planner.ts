import type { Day } from './calendar'
import { dueItems, isDue } from './schedule'
import type { ItemId, ProgressMap, Session } from './types'

export const REVIEWS_PER_SESSION = 6
export const TASKS_PER_SESSION = 5
export const CHALLENGE_PASS = 6

/** One element, with any big ideas taught just before or after it. */
export interface TeachingStep {
  before?: ItemId[]
  item: ItemId
  after?: ItemId[]
}

/** Only what the planner needs from a pack. */
export interface PackOutline {
  id: string
  teach: TeachingStep[]
}

/** The items that count: elements, not ideas. */
export const coreOf = (pack: PackOutline): ItemId[] => pack.teach.map((t) => t.item)

export interface SessionPlan {
  remember: ItemId[]
  learn: ItemId[]
}

export const openPack = (packs: PackOutline[], passed: string[]) => packs.find((p) => !passed.includes(p.id)) ?? null

export function learnedOn(sessions: Session[], day: Day): ItemId[] {
  return sessions.flatMap((s) => s.learned.filter((m) => m.day === day).map((m) => m.item))
}

/** The next few new elements, together with the big ideas that sit beside them. */
export function nextToLearn(pack: PackOutline | null, progress: ProgressMap, limit: number): ItemId[] {
  const chosen: ItemId[] = []
  let room = limit
  for (const { before = [], item, after = [] } of pack?.teach ?? []) {
    if (!progress[item]) {
      if (room <= 0) break
      room -= 1
    }
    // An idea can be left over when a child stopped halfway last time.
    chosen.push(...[...before, item, ...after].filter((id) => !progress[id]))
  }
  return chosen
}

export function planSession(input: {
  today: Day
  progress: ProgressMap
  sessions: Session[]
  packs: PackOutline[]
  passed: string[]
  newPerDay: number
}): SessionPlan {
  const due = dueItems(input.progress, input.today)
  const pack = openPack(input.packs, input.passed)
  const learnedToday = learnedOn(input.sessions, input.today).filter((id) => input.packs.some((p) => coreOf(p).includes(id)))
  const room = due.length <= REVIEWS_PER_SESSION ? input.newPerDay - learnedToday.length : 0
  return { remember: due.slice(0, REVIEWS_PER_SESSION), learn: nextToLearn(pack, input.progress, room) }
}

/** Every element in the open pack has been remembered on a later day. */
export function challengeReady(pack: PackOutline | null, progress: ProgressMap, today: Day): boolean {
  return !!pack && coreOf(pack).every((id) => progress[id] && progress[id].box >= 2 && !isDue(progress[id], today))
}

export type Ending = 'show' | 'challenge' | 'none'

/** Decided after Remember, because Remember can be what makes the challenge ready. */
export function endingFor(plan: SessionPlan, pack: PackOutline | null, progress: ProgressMap, today: Day): Ending {
  if (plan.learn.length) return 'show'
  if (challengeReady(pack, progress, today)) return 'challenge'
  return plan.remember.length ? 'show' : 'none'
}
