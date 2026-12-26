import { addDays, daysBetween, type Day } from './calendar'
import { allOf, challengeReady, coreOf, type PackOutline } from './planner'
import { stageOf } from './schedule'
import type { Answer, ChallengeResult, ItemId, ProgressMap, Session, Stage } from './types'

export type NextStep =
  | { kind: 'mixing'; items: [ItemId, ItemId] }
  | { kind: 'missed'; item: ItemId; times: number }
  | { kind: 'challenge'; pack: string }
  | { kind: 'away'; days: number }
  | { kind: 'start' }
  | { kind: 'fine' }

export interface Overview {
  lastPlayed: Day | null
  sessionsThisWeek: number
  stages: Record<Exclude<Stage, 'new'>, number>
  next: NextStep
}

const plays = (sessions: Session[]) => sessions.filter((s) => s.kind === 'play')

function mostMixedUp(sessions: Session[], packs: PackOutline[], today: Day): [ItemId, ItemId] | null {
  const known = new Set(packs.flatMap(allOf))
  const counts = new Map<string, number>()
  const since = addDays(today, -14)
  for (const a of sessions.flatMap((s) => s.answers)) {
    // Mixing things up before any lesson says nothing about remembering.
    if (a.right || a.step === 'practice' || a.step === 'try' || !a.chose || a.chose === a.item || a.day < since || !known.has(a.item) || !known.has(a.chose)) continue
    const key = [a.item, a.chose].sort().join('|')
    counts.set(key, (counts.get(key) ?? 0) + 1)
  }
  const [top] = [...counts].sort((a, b) => b[1] - a[1])
  return top && top[1] >= 2 ? (top[0].split('|') as [ItemId, ItemId]) : null
}

export interface Hard { item: ItemId; times: number }

/** Missed three times or more, the most often first. One that has become strong again needs no help. */
export function needsHelp(packs: PackOutline[], progress: ProgressMap): Hard[] {
  return packs.flatMap(coreOf).flatMap((id) => progress[id] ?? [])
    .filter((p) => p.timesMissed >= 3 && p.box < 4)
    .sort((a, b) => b.timesMissed - a.timesMissed)
    .map((p) => ({ item: p.item, times: p.timesMissed }))
}

export function overview(input: { sessions: Session[]; progress: ProgressMap; packs: PackOutline[]; pack: PackOutline | null; today: Day }): Overview {
  const { progress, today } = input
  const played = plays(input.sessions)
  const lastPlayed = played.reduce<Day | null>((d, s) => (!d || s.localDay > d ? s.localDay : d), null)
  const stages = { learning: 0, strong: 0, longTerm: 0 }
  for (const id of input.packs.flatMap(coreOf)) {
    const stage = stageOf(progress[id])
    if (stage !== 'new') stages[stage] += 1
  }

  const mixing = mostMixedUp(input.sessions, input.packs, today)
  const [missed] = needsHelp(input.packs, progress)
  const away = lastPlayed ? daysBetween(lastPlayed, today) : 0
  const next: NextStep = !lastPlayed ? { kind: 'start' }
    : mixing ? { kind: 'mixing', items: mixing }
    : missed ? { kind: 'missed', ...missed }
    : challengeReady(input.pack, progress, today) ? { kind: 'challenge', pack: input.pack!.id }
    : away >= 5 ? { kind: 'away', days: away }
    : { kind: 'fine' }

  return { lastPlayed, sessionsThisWeek: played.filter((s) => daysBetween(s.localDay, today) < 7).length, stages, next }
}

// ---- Is it sticking? ----

export const LONG_GAP_DAYS = 16
export const ENOUGH_ANSWERS = 20
export const GOAL = 0.8

/** First answers about an element the child had not seen for 16 days or more. The only real test of remembering. */
export function sticking(sessions: Session[], packs: PackOutline[]) {
  const core = new Set(packs.flatMap(coreOf))
  const late = sessions.flatMap((s) => s.answers).filter((a) => a.step !== 'practice' && a.step !== 'try' && core.has(a.item) && (a.daysSinceSeen ?? 0) >= LONG_GAP_DAYS)
  const right = late.filter((a) => a.right).length
  return { right, total: late.length, enough: late.length >= ENOUGH_ANSWERS, share: late.length ? right / late.length : 0 }
}

// ---- Activity ----

export interface Played {
  id: string
  day: Day
  minutes: number
  learned: ItemId[]
  /** Already known, from a pack tried before its lessons. */
  knew: ItemId[]
  /** Tasks, not elements: sorting six tiles is one task. */
  right: number
  total: number
  completed: boolean
  challenge: ChallengeResult | null
  tried: boolean
}

/** One task can give several answers. They are saved together, one millisecond apart. */
function tasksOf(answers: Answer[]): Answer[][] {
  const tasks: Answer[][] = []
  for (const a of answers.filter((x) => x.step !== 'practice')) {
    const last = tasks.at(-1)?.at(-1)
    if (last && last.task === a.task && last.step === a.step && a.at - last.at === 1) tasks.at(-1)!.push(a)
    else tasks.push([a])
  }
  return tasks
}

/** Newest first. Looking around the table is not a session. */
export function activity(sessions: Session[], packs: PackOutline[]): Played[] {
  const core = new Set(packs.flatMap(coreOf))
  return plays(sessions).sort((a, b) => b.start - a.start).map((s) => {
    const tasks = tasksOf(s.answers)
    const learned = s.learned.filter((m) => core.has(m.item))
    return {
      id: s.id, day: s.localDay, minutes: Math.round(s.activeSeconds / 60), completed: s.completed, challenge: packs.some((p) => p.id === s.challenge?.pack) ? s.challenge : null,
      learned: learned.filter((m) => !m.box).map((m) => m.item), knew: learned.filter((m) => m.box).map((m) => m.item),
      right: tasks.filter((t) => t.every((a) => a.right)).length, total: tasks.length, tried: s.answers.some((a) => a.step === 'try'),
    }
  })
}
