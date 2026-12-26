import { addDays, daysBetween, type Day } from './calendar'
import { challengeReady, coreOf, type PackOutline } from './planner'
import { stageOf } from './schedule'
import type { ItemId, ProgressMap, Session, Stage } from './types'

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

function mostMixedUp(sessions: Session[], today: Day): [ItemId, ItemId] | null {
  const counts = new Map<string, number>()
  const since = addDays(today, -14)
  for (const a of sessions.flatMap((s) => s.answers)) {
    if (a.right || a.step === 'practice' || !a.chose || a.chose === a.item || a.day < since) continue
    const key = [a.item, a.chose].sort().join('|')
    counts.set(key, (counts.get(key) ?? 0) + 1)
  }
  const [top] = [...counts].sort((a, b) => b[1] - a[1])
  return top && top[1] >= 2 ? (top[0].split('|') as [ItemId, ItemId]) : null
}

export function overview(input: { sessions: Session[]; progress: ProgressMap; packs: PackOutline[]; pack: PackOutline | null; today: Day }): Overview {
  const { progress, today } = input
  const played = plays(input.sessions)
  const lastPlayed = played.reduce<Day | null>((d, s) => (!d || s.localDay > d ? s.localDay : d), null)
  const core = input.packs.flatMap(coreOf)
  const stages = { learning: 0, strong: 0, longTerm: 0 }
  for (const id of core) {
    const stage = stageOf(progress[id])
    if (stage !== 'new') stages[stage] += 1
  }

  const mixing = mostMixedUp(input.sessions, today)
  const [missed] = core.map((id) => progress[id]).filter((p) => p && p.timesMissed >= 3 && p.box < 4).sort((a, b) => b!.timesMissed - a!.timesMissed)
  const away = lastPlayed ? daysBetween(lastPlayed, today) : 0
  const next: NextStep = !lastPlayed ? { kind: 'start' }
    : mixing ? { kind: 'mixing', items: mixing }
    : missed ? { kind: 'missed', item: missed.item, times: missed.timesMissed }
    : challengeReady(input.pack, progress, today) ? { kind: 'challenge', pack: input.pack!.id }
    : away >= 5 ? { kind: 'away', days: away }
    : { kind: 'fine' }

  return { lastPlayed, sessionsThisWeek: played.filter((s) => daysBetween(s.localDay, today) < 7).length, stages, next }
}
