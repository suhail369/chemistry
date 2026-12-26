import { useEffect, useMemo, useState } from 'react'
import { useFamily } from '../../app/context'
import { contentOf, ideaOf, isElement, nameOf, packsFor, PHASES, type Phase } from '../../content'
import type { PackContent } from '../../content/types'
import { today } from '../../data/clock'
import type { Child } from '../../data/records'
import { openPack } from '../../engine/planner'
import { GOAL, overview, sticking, type NextStep } from '../../engine/report'
import { passedPacks, rebuild } from '../../engine/schedule'
import type { ItemId, Session } from '../../engine/types'
import { parent as t } from '../../text/en'

/** Everything the parent pages show about one child, worked out from the sessions. */
export function useReport({ id, resetAt, settings }: Child) {
  const { store } = useFamily()
  const [sessions, setSessions] = useState<Session[] | null>(null)
  useEffect(() => store.watchSessions({ id, resetAt }, setSessions), [store, id, resetAt])
  const day = today()
  const opened = settings.phases.join()
  return useMemo(() => (sessions ? reportOn(sessions, opened.split(','), day) : null), [sessions, day, opened])
}

/** Each phase is measured on its own. Their numbers are never added together. */
export function reportOn(sessions: Session[], opened: string[], day: string) {
  const packs = packsFor(opened)
  const progress = rebuild(sessions), passed = passedPacks(sessions), pack = openPack(packs, passed)
  const phases = PHASES.map((id) => ({ id, packs: packs.filter((p) => p.phase === id) })).filter((p) => p.packs.length)
    .map((p) => ({ ...p, stages: overview({ sessions, progress, packs: p.packs, pack, today: day }).stages, sticking: sticking(sessions, p.packs) }))
  /** The phase of the pack they are on, or the last one when every pack is done. */
  const now = phases.find((p) => p.id === pack?.phase) ?? phases.at(-1)!
  const next = PHASES[phases.length] as Phase | undefined
  const last = phases.at(-1)!
  const ready = next && !pack && last.sticking.enough && last.sticking.share >= GOAL && packsFor([next]).length > packsFor([]).length ? next : null
  return { sessions, progress, passed, packs, pack, day, phases, now, ready, overview: overview({ sessions, progress, packs, pack, today: day }) }
}

/** "Pack 3", or "Phase 2, Pack 1" once there is more than one phase to tell apart. */
export function packNumber(packs: PackContent[], id: string): string {
  const pack = packs.find((p) => p.id === id)!
  return t.packNumber(packs.filter((p) => p.phase === pack.phase).indexOf(pack) + 1, PHASES.indexOf(pack.phase as Phase) + 1)
}

export const tipOf = (id: ItemId) => contentOf(id)?.parentTip ?? ideaOf(id)?.parentTip ?? ''

/** One plain sentence on what to do next. */
export function nextSentence(child: Child, next: NextStep): string {
  switch (next.kind) {
    case 'mixing': return t.nextStep.mixing(child.name, nameOf(next.items[0]), nameOf(next.items[1]), next.items.every(isElement))
    case 'missed': return t.nextStep.missed(child.name, nameOf(next.item), tipOf(next.item))
    case 'away': return t.nextStep.away(next.days)
    default: return t.nextStep[next.kind]
  }
}
