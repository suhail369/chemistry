import type { Day } from './calendar'
import { dueItems, isDue } from './schedule'
import type { ItemId, ProgressMap, Session } from './types'

export const REVIEWS_PER_SESSION = 6
export const TASKS_PER_SESSION = 5
/** Big ideas a child skipped by already knowing a whole pack. A few at a time. */
export const IDEAS_PER_SESSION = 3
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
  /** At most this many new items a day, whatever the parent's setting. */
  perDay?: number
  teach: TeachingStep[]
}

/** Everything a pack teaches, in order: its items and the big ideas beside them. */
export const allOf = (pack: PackOutline): ItemId[] => pack.teach.flatMap((t) => [...(t.before ?? []), t.item, ...(t.after ?? [])])

/** The items that count: elements, not ideas. */
export const coreOf = (pack: PackOutline): ItemId[] => pack.teach.map((t) => t.item)

export interface SessionPlan {
  remember: ItemId[]
  learn: ItemId[]
  /** A pack to try before its lessons, when a parent has asked for that. */
  tryPack: string | null
}

export const openPack = <P extends PackOutline>(packs: P[], passed: string[]): P | null => packs.find((p) => !passed.includes(p.id)) ?? null

/** Taught that day. Things the child already knew had no lesson, so they are not here. */
export function learnedOn(sessions: Session[], day: Day): ItemId[] {
  return sessions.flatMap((s) => s.learned.filter((m) => m.day === day && !m.box).map((m) => m.item))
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

/** Ideas from packs that were passed without their lessons. */
function skippedIdeas(packs: PackOutline[], passed: string[], progress: ProgressMap): ItemId[] {
  return packs.filter((p) => passed.includes(p.id)).flatMap((p) => p.teach.flatMap((t) => [...(t.before ?? []), ...(t.after ?? [])])).filter((id) => !progress[id])
}

export function planSession(input: {
  today: Day
  progress: ProgressMap
  sessions: Session[]
  packs: PackOutline[]
  passed: string[]
  newPerDay: number
  tryFirst?: boolean
}): SessionPlan {
  // Another device can have a newer site, with things this one cannot ask about. They wait, and nothing is lost.
  const known = new Set(input.packs.flatMap(allOf))
  const due = dueItems(input.progress, input.today).filter((id) => known.has(id))
  const pack = openPack(input.packs, input.passed)
  const learnedToday = learnedOn(input.sessions, input.today).filter((id) => input.packs.some((p) => coreOf(p).includes(id)))
  const busy = due.length > REVIEWS_PER_SESSION
  const room = busy ? 0 : Math.min(input.newPerDay, pack?.perDay ?? input.newPerDay) - learnedToday.length
  const remember = due.slice(0, REVIEWS_PER_SESSION)
  if (input.tryFirst && pack && coreOf(pack).every((id) => !input.progress[id])) return { remember, learn: [], tryPack: pack.id }
  const ideas = busy ? [] : skippedIdeas(input.packs, input.passed, input.progress).slice(0, IDEAS_PER_SESSION)
  return { remember, learn: [...ideas, ...(ideas.length < IDEAS_PER_SESSION ? nextToLearn(pack, input.progress, room) : [])], tryPack: null }
}

/** Every element in the open pack has been remembered on a later day. */
export function challengeReady(pack: PackOutline | null, progress: ProgressMap, today: Day): boolean {
  return !!pack && coreOf(pack).every((id) => progress[id] && progress[id].box >= 2 && !isDue(progress[id], today))
}

export type Ending = 'show' | 'challenge' | 'try' | 'none'

/** Decided after Remember, because Remember can be what makes the challenge ready. */
export function endingFor(plan: SessionPlan, pack: PackOutline | null, progress: ProgressMap, today: Day): Ending {
  if (plan.tryPack) return 'try'
  if (plan.learn.length) return 'show'
  if (challengeReady(pack, progress, today)) return 'challenge'
  return plan.remember.length ? 'show' : 'none'
}
