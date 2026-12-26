import { localDay } from '../engine/calendar'
import { daysSinceSeen, rebuild } from '../engine/schedule'
import { SCHEMA_VERSION, type ChallengeResult, type ItemId, type Progress, type ProgressMap, type Session, type Step } from '../engine/types'

/** A pause longer than this does not count as playing. */
export const IDLE_SECONDS = 30

export interface RecorderOptions {
  phase: string
  kind: Session['kind']
  deviceId: string
  now: () => Date
  /** This child's other sessions, read fresh each time so another device's work is included. */
  others: () => Session[]
  /** Called after every answer. Must not wait for the internet. */
  save: (session: Session, changed: Progress[]) => void
  id?: string
}

/**
 * Writes one session for one child. The child is fixed when it is created,
 * so switching player can never send an answer to the wrong place.
 */
export class SessionRecorder {
  private session: Session
  private lastTouch: number
  private closed = false

  constructor(private options: RecorderOptions) {
    const start = options.now()
    this.lastTouch = start.getTime()
    const existing = options.id ? options.others().find((s) => s.id === options.id) : undefined
    this.session = existing ?? {
      schemaVersion: SCHEMA_VERSION, id: options.id ?? crypto.randomUUID(), phase: options.phase, kind: options.kind, deviceId: options.deviceId,
      localDay: localDay(start), start: start.getTime(), end: start.getTime(), activeSeconds: 0, completed: false,
      learned: [], seen: [], answers: [], challenge: null,
    }
  }

  all(): Session[] {
    return [...this.options.others().filter((s) => s.id !== this.session.id), this.session]
  }
  progress(): ProgressMap {
    return rebuild(this.all())
  }

  /** Any tap or key press. Only time spent doing something is counted. */
  touch() {
    const at = this.options.now().getTime()
    this.session = { ...this.session, activeSeconds: this.session.activeSeconds + Math.min(IDLE_SECONDS, Math.max(0, at - this.lastTouch) / 1000) }
    this.lastTouch = at
  }

  learned(item: ItemId) {
    this.write({ learned: [...this.session.learned, this.moment(item)] }, [item])
  }
  saw(...items: ItemId[]) {
    const { day, at } = this.moment('')
    this.write({ seen: [...this.session.seen, ...items.map((item, i) => ({ item, day, at: at + i }))] }, items)
  }
  answered(results: { item: ItemId; right: boolean; chose: ItemId | null }[], task: string, step: Step) {
    const progress = this.progress()
    const { day, at } = this.moment('')
    const answers = results.map((r, i) => ({
      ...r, task, step, box: progress[r.item]?.box ?? 0, daysSinceSeen: daysSinceSeen(progress[r.item], day), day, at: at + i,
    }))
    this.write({ answers: [...this.session.answers, ...answers] }, results.map((r) => r.item))
  }
  /** A pack tried before its lessons. What the child knew skips the lesson and starts in box 2. */
  tried(known: ItemId[], result: Omit<ChallengeResult, 'at'>) {
    const { day, at } = this.moment('')
    this.write({
      learned: [...this.session.learned, ...known.map((item, i) => ({ item, day, at: at + i, box: 2 as const }))],
      challenge: { ...result, at: at + known.length },
    }, known)
  }
  challenge(result: Omit<ChallengeResult, 'at'>) {
    this.write({ challenge: { ...result, at: this.moment('').at } }, [])
  }
  finish() {
    if (this.closed) return
    this.write({ completed: true }, [])
    this.closed = true
  }
  /** The child left early. What they did is kept, and the session stays marked as unfinished. */
  leave() {
    if (this.closed || !this.started) return
    this.write({}, [])
    this.closed = true
  }

  private get started() {
    const { learned, seen, answers } = this.session
    return learned.length + seen.length + answers.length > 0
  }
  private moment(item: ItemId) {
    const date = this.options.now()
    // Two entries never share a time, so replaying them always gives the same order.
    const last = Math.max(0, ...this.session.learned.map((m) => m.at), ...this.session.seen.map((m) => m.at), ...this.session.answers.map((a) => a.at))
    return { item, day: localDay(date), at: Math.max(date.getTime(), last + 1) }
  }
  private write(part: Partial<Session>, items: ItemId[]) {
    if (this.closed) return
    this.touch()
    this.session = { ...this.session, ...part, end: Math.max(this.session.end, this.options.now().getTime()) }
    const progress = this.progress()
    this.options.save(this.session, [...new Set(items)].flatMap((i) => progress[i] ?? []))
  }
}
