import { SCHEMA_VERSION, type ItemId, type Session } from '../engine/types'

/** Phases a parent can open. The first is always open. The security rules have the same list. */
export const LATER_PHASES = ['inside-the-atom']

export interface Child {
  id: string
  schemaVersion: number
  name: string
  colour: string
  picture: string
  hidden: boolean
  createdAt: number
  /** tryFirst: each new pack starts with its challenge, until something in it is missed. */
  settings: { autoRead: boolean; newPerDay: 1 | 2 | 3; sounds: boolean; tryFirst: boolean; phases: string[] }
  /** The pictures a child chose as "My trick" for an element. */
  tricks: Record<ItemId, string[]>
  /** Sessions that started before this moment no longer count. 0 means never reset. */
  resetAt: number
  /** Being deleted. Shown nowhere, and finished the next time a parent is online. */
  deleting: boolean
}

type Raw = Record<string, unknown>

/** One step per version, applied in order. Version 1 is the first, so there are none yet. */
const SESSION_UPGRADES: ((s: Raw) => Raw)[] = []
const CHILD_UPGRADES: ((c: Raw) => Raw)[] = []

function upgrade(raw: Raw, steps: ((r: Raw) => Raw)[]): Raw {
  const from = typeof raw.schemaVersion === 'number' ? raw.schemaVersion : 1
  // A record from a newer version of the site is left as it is.
  return from >= SCHEMA_VERSION ? raw : { ...steps.slice(from - 1).reduce((r, step) => step(r), raw), schemaVersion: SCHEMA_VERSION }
}

/** Fills any gap with a safe value, so one odd record can never stop a child from playing. */
export function readSession(id: string, raw: Raw): Session {
  const s = upgrade(raw, SESSION_UPGRADES) as Partial<Session>
  return {
    schemaVersion: s.schemaVersion ?? SCHEMA_VERSION, id, phase: s.phase ?? 'periodic-table', kind: s.kind ?? 'play', deviceId: s.deviceId ?? '',
    localDay: s.localDay ?? '1970-01-01', start: s.start ?? 0, end: s.end ?? 0, activeSeconds: s.activeSeconds ?? 0, completed: s.completed ?? false,
    learned: s.learned ?? [], seen: s.seen ?? [], answers: s.answers ?? [], challenge: s.challenge ?? null,
  }
}

export function readChild(id: string, raw: Raw): Child {
  const c = upgrade(raw, CHILD_UPGRADES) as Partial<Child>
  return {
    id, schemaVersion: c.schemaVersion ?? SCHEMA_VERSION, name: c.name ?? '', colour: c.colour ?? 'blue', picture: c.picture ?? 'star',
    hidden: c.hidden ?? false, createdAt: c.createdAt ?? 0, settings: { autoRead: false, newPerDay: 3, sounds: true, tryFirst: false, phases: [], ...c.settings }, tricks: c.tricks ?? {},
    resetAt: c.resetAt ?? 0, deleting: c.deleting ?? false,
  }
}
