import { useEffect, useMemo, useState } from 'react'
import { useFamily } from '../../app/context'
import { contentOf, nameOf, packsFor } from '../../content'
import { today } from '../../data/clock'
import type { Child } from '../../data/records'
import { openPack } from '../../engine/planner'
import { overview, type NextStep } from '../../engine/report'
import { passedPacks, rebuild } from '../../engine/schedule'
import type { Session } from '../../engine/types'
import { parent as t } from '../../text/en'

/** Everything the parent pages show about one child, worked out from the sessions. */
export function useReport({ id, resetAt, settings }: Child) {
  const { store } = useFamily()
  const [sessions, setSessions] = useState<Session[] | null>(null)
  useEffect(() => store.watchSessions({ id, resetAt }, setSessions), [store, id, resetAt])
  const day = today()
  const opened = settings.phases.join()
  return useMemo(() => {
    if (!sessions) return null
    const packs = packsFor(opened.split(','))
    const progress = rebuild(sessions), passed = passedPacks(sessions), pack = openPack(packs, passed)
    return { sessions, progress, passed, packs, pack, day, overview: overview({ sessions, progress, packs, pack, today: day }) }
  }, [sessions, day, opened])
}

/** One plain sentence on what to do next. */
export function nextSentence(child: Child, next: NextStep): string {
  switch (next.kind) {
    case 'mixing': return t.nextStep.mixing(child.name, nameOf(next.items[0]), nameOf(next.items[1]))
    case 'missed': return t.nextStep.missed(child.name, nameOf(next.item), contentOf(next.item)?.parentTip ?? '')
    case 'away': return t.nextStep.away(next.days)
    default: return t.nextStep[next.kind]
  }
}
