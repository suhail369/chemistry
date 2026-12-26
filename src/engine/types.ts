import type { Day } from './calendar'

export const SCHEMA_VERSION = 1

/** For example "pt.He" or "pt.idea.family". */
export type ItemId = string

/** remember and challenge move boxes. show and practice never do. try is a Pack Challenge taken before its lessons. */
export type Step = 'remember' | 'show' | 'challenge' | 'practice' | 'try'

export interface Answer {
  item: ItemId
  task: string
  step: Step
  /** The item's box when the question was asked. */
  box: number
  right: boolean
  /** The wrong item the child picked, when the task offers items. */
  chose: ItemId | null
  daysSinceSeen: number | null
  day: Day
  at: number
}

export interface Moment {
  item: ItemId
  day: Day
  at: number
  /** Set when the child already knew it, so there was no lesson and it starts in this box. */
  box?: 2
}

export interface ChallengeResult {
  pack: string
  right: number
  total: number
  passed: boolean
  at: number
}

export interface Session {
  schemaVersion: number
  id: string
  phase: string
  kind: 'play' | 'explore'
  deviceId: string
  localDay: Day
  start: number
  end: number
  activeSeconds: number
  completed: boolean
  learned: Moment[]
  seen: Moment[]
  answers: Answer[]
  challenge: ChallengeResult | null
}

export interface Progress {
  schemaVersion: number
  phase: string
  item: ItemId
  box: 1 | 2 | 3 | 4 | 5
  longTerm: boolean
  nextReview: Day
  lastAnswered: Day | null
  lastSeen: Day
  /** Day of the latest first-try miss. Missed items come first in the next Remember step. */
  missedOn: Day | null
  timesMissed: number
  answersApplied: number
}

export type ProgressMap = Record<ItemId, Progress>
export type Stage = 'new' | 'learning' | 'strong' | 'longTerm'
