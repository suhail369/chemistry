import { localDay } from '../engine/calendar'
import { SCHEMA_VERSION, type Answer, type ChallengeResult, type Moment, type Session } from '../engine/types'
import { LATER_PHASES, readChild, readSession, type Child } from './records'

/** One child's data, as a file the parent keeps. */
export interface ChildFile {
  app: 'element-tray'
  fileVersion: 1
  savedAt: string
  child: Child
  sessions: Session[]
}

export const makeFile = (child: Child, sessions: Session[], at: Date): ChildFile => ({
  app: 'element-tray', fileVersion: 1, savedAt: at.toISOString(), child, sessions: [...sessions].sort((a, b) => a.start - b.start),
})

export const fileName = (file: ChildFile) =>
  `element-tray-${file.child.name.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || 'child'}-${localDay(new Date(file.savedAt))}.json`

type Raw = Record<string, unknown>
const isMap = (v: unknown): v is Raw => typeof v === 'object' && v !== null && !Array.isArray(v)
const isId = (v: unknown): v is string => typeof v === 'string' && v.length > 0 && v.length <= 80
const isDay = (v: unknown) => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v)
const isCount = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v) && v >= 0
const isBool = (v: unknown) => typeof v === 'boolean'

function need(...checks: boolean[]) {
  if (checks.includes(false)) throw new Error('This file is not a copy of a child from this site')
}

function moment(v: unknown): Moment {
  need(isMap(v)); const m = v as Raw
  need(isId(m.item), isDay(m.day), isCount(m.at), m.box === undefined || m.box === 2)
  return { item: m.item, day: m.day, at: m.at, ...(m.box ? { box: m.box } : {}) } as Moment
}
function answer(v: unknown): Answer {
  need(isMap(v)); const a = v as Raw
  need(isId(a.item), isId(a.task), ['remember', 'show', 'challenge', 'practice', 'try'].includes(a.step as string), isCount(a.box), isBool(a.right),
    a.chose === null || isId(a.chose), a.daysSinceSeen === null || typeof a.daysSinceSeen === 'number', isDay(a.day), isCount(a.at))
  const { item, task, step, box, right, chose, daysSinceSeen, day, at } = a
  return { item, task, step, box, right, chose, daysSinceSeen, day, at } as Answer
}
function challenge(v: unknown): ChallengeResult | null {
  if (v === null || v === undefined) return null
  need(isMap(v)); const c = v as Raw
  need(isId(c.pack), isCount(c.right), isCount(c.total), isBool(c.passed), isCount(c.at))
  return { pack: c.pack, right: c.right, total: c.total, passed: c.passed, at: c.at } as ChallengeResult
}
function session(v: unknown): Session {
  need(isMap(v)); const raw = v as Raw
  need(isId(raw.id) && !(raw.id as string).includes('/'), isCount(raw.start), isDay(raw.localDay)) // Reading fills gaps, so the parts that matter are checked first.
  const s = readSession(raw.id as string, raw)
  need(isId(s.phase), isId(s.deviceId), ['play', 'explore'].includes(s.kind), isDay(s.localDay), isCount(s.start), isCount(s.end), s.end >= s.start,
    isCount(s.activeSeconds), s.activeSeconds <= 86_400, isBool(s.completed), Array.isArray(s.learned), Array.isArray(s.seen), Array.isArray(s.answers))
  return { ...s, learned: s.learned.map(moment), seen: s.seen.map(moment), answers: s.answers.map(answer), challenge: challenge(s.challenge) }
}
function child(v: unknown): Child {
  need(isMap(v)); const raw = v as Raw
  need(isId(raw.id) && !(raw.id as string).includes('/'))
  const c = readChild(raw.id as string, raw)
  need(typeof c.name === 'string' && c.name.length >= 1 && c.name.length <= 24, isId(c.colour), isId(c.picture), isBool(c.hidden), isCount(c.createdAt), isMap(c.settings), isMap(c.tricks))
  need(Object.values(c.tricks).every((t) => Array.isArray(t) && t.every(isId)))
  const { autoRead, newPerDay, sounds, tryFirst, phases } = c.settings
  need(isBool(autoRead), [1, 2, 3].includes(newPerDay), isBool(sounds), isBool(tryFirst), Array.isArray(phases))
  return { ...c, settings: { autoRead, newPerDay, sounds, tryFirst, phases: LATER_PHASES.filter((p) => phases.includes(p)) } }
}

/** Checks every part of a chosen file before any of it is saved. Throws when something is not right. */
export function readFile(text: string): ChildFile {
  const raw: unknown = JSON.parse(text)
  need(isMap(raw)); const f = raw as Raw
  need(f.app === 'element-tray', f.fileVersion === 1, typeof f.savedAt === 'string' && !Number.isNaN(Date.parse(f.savedAt)), Array.isArray(f.sessions))
  const sessions = (f.sessions as unknown[]).map(session)
  need(sessions.every((s) => s.schemaVersion <= SCHEMA_VERSION))
  return { app: 'element-tray', fileVersion: 1, savedAt: f.savedAt as string, child: child(f.child), sessions }
}
