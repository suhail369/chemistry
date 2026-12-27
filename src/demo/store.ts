import type { ChildFile } from '../data/child-file'
import { makeFile } from '../data/child-file'
import { now } from '../data/clock'
import type { Child } from '../data/records'
import type { openStore as openRealStore, Store } from '../data/store'
import type { Session } from '../engine/types'
import { sampleFamily, type Family } from './sample'

export type { Store }

/** The demo build uses this file in place of data/store.ts. Everything stays in the visitor's own browser. */
const KEY = 'element-tray-demo'

let family: Family | null = null
const watchers = new Set<() => void>()

function load(): Family {
  if (family) return family
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Family | null
    if (saved && Array.isArray(saved.children) && typeof saved.sessions === 'object') return (family = saved)
  } catch { /* Damaged or blocked. The sample is always there. */ }
  return (family = sampleFamily(now()))
}
function change(next: Family) {
  family = next
  try { localStorage.setItem(KEY, JSON.stringify(next)) } catch { /* Full or blocked. It lasts until the page closes. */ }
  watchers.forEach((w) => w())
}

/** Back to the sample children. Tests pass false to act like a page that is opened again. */
export function forgetDemo(everywhere = true) {
  family = null
  if (everywhere) localStorage.removeItem(KEY)
}

/** Answers a little later, as the real one does, so nothing changes in the middle of drawing a page. */
function watch(send: () => void) {
  let live = true
  const later = () => queueMicrotask(() => { if (live) send() })
  watchers.add(later)
  later()
  return () => { live = false; watchers.delete(later) }
}

export const deviceId = () => 'demo'
export const saving = { subscribe: (_: () => void) => () => {}, isSaved: () => true }

export const openStore: typeof openRealStore = () => {
  const sessionsOf = ({ id, resetAt }: Pick<Child, 'id' | 'resetAt'>) => (load().sessions[id] ?? []).filter((s) => s.start >= resetAt)
  const putChild = (child: Child) => {
    const { children, sessions } = load()
    const known = children.some((c) => c.id === child.id)
    change({ sessions, children: known ? children.map((c) => (c.id === child.id ? child : c)) : [...children, child] })
  }
  const putSessions = (id: string, list: Session[]) => change({ ...load(), sessions: { ...load().sessions, [id]: list } })

  return {
    watchChildren: (show) => watch(() => show([...load().children].sort((a, b) => a.createdAt - b.createdAt))),
    watchSessions: (child, show) => watch(() => show(sessionsOf(child))),
    createFamily: async () => {},
    addChild: putChild,
    saveChild: putChild,
    saveSession: (childId, session) => putSessions(childId, [...(load().sessions[childId] ?? []).filter((s) => s.id !== session.id), structuredClone(session)]),
    repairProgress: async () => {}, // Progress is always worked out from the sessions.
    tidy: async () => {},
    deleteChild: async ({ id }) => {
      const { children, sessions: { [id]: _, ...sessions } } = load()
      change({ children: children.filter((c) => c.id !== id), sessions })
    },
    resetChild: async (child) => {
      putChild({ ...child, tricks: {}, resetAt: 0 })
      putSessions(child.id, [])
    },
    downloadChild: async (child) => makeFile(child, sessionsOf(child), now()),
    restoreChild: async ({ child, sessions }: ChildFile) => {
      const mine = load().sessions[child.id] ?? [], have = new Set(mine.map((s) => s.id))
      if (!load().children.some((c) => c.id === child.id)) putChild({ ...child, resetAt: 0, deleting: false })
      putSessions(child.id, [...mine, ...sessions.filter((s) => !have.has(s.id))])
    },
  }
}
