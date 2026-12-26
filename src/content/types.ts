import type { ItemId } from '../engine/types'
import type { TeachingStep } from '../engine/planner'

/**
 * Child-facing text. [He] marks a symbol, so the voice spells it instead of reading "he".
 * Every fact carries the key of a source in sources.ts. Questions and instructions have none.
 */
export interface Line {
  text: string
  source?: string
}

export interface PictureRef {
  /** Name of a drawing in src/art. */
  art: string
  label: string
  /** Every item that would be a fair answer for this picture. Keeps tasks to one right answer. */
  fits: ItemId[]
}

export interface ElementContent {
  id: ItemId
  symbol: string
  /** The first picture is the main one. */
  pictures: PictureRef[]
  front: Line
  /** A short trick for remembering the symbol. Shown with the symbol, and after a miss. Never tested. */
  clue: Line[]
  lesson: {
    meet: { art: string; ask: string; tap: string; found: Line[] }
    like: { word?: { term: string; art: string; line: Line }; sides: { label: string; art: string; lines: Line[] }[] }
    home: { shape: string }
  }
  more: { label: string; lines: Line[] }[]
  match: { right: Line; wrong: Line }
  /** Tempting letters for the spelling task. */
  decoys: string[]
  parentTip: string
}

export interface IdeaQuestion {
  prompt: string
  symbol?: ItemId
  options: { id: string; label: string; art?: string }[]
  answer: string
  explain: Line
}

export interface IdeaContent {
  id: ItemId
  title: string
  screens: { art: string; lines: Line[]; realName?: string }[]
  questions: IdeaQuestion[]
  askAloud: { question: string; listenFor: string }
}

export interface SortContent {
  id: string
  /** The idea that must be taught first. */
  needs: ItemId
  prompt: string
  trays: [yes: string, no: string]
  members: ItemId[]
  /** Items that fit neither tray, so they are never asked about. */
  neither?: ItemId[]
  /** {item} becomes the element's name. */
  isYes: string
  isNo: string
}

export interface ProblemContent {
  id: string
  item: ItemId
  art: string
  prompt: string[]
  right: Line
  wrong: Line
  /** Every item that would also solve it. These are never offered beside the answer. */
  fits: ItemId[]
}

/** Two items that join to make something new, such as salt. Always pretend. */
export interface JoinContent {
  id: string
  parts: [ItemId, ItemId]
  art: string
  prompt: string[]
  right: Line
  wrong: Line
  /** Every other item that could join with one of the parts. These are never offered beside them. */
  fits: ItemId[]
}

export type StoryTask =
  | { type: string; item: ItemId; prompt?: string }
  | { type: 'fix'; problem: string }
  | { type: 'sort'; sort: string }
  | { type: 'join'; join: string }

export interface PackContent {
  id: string
  phase: string
  order: number
  title: string
  teach: TeachingStep[]
  elements: ElementContent[]
  ideas: IdeaContent[]
  sorts: SortContent[]
  problems: ProblemContent[]
  joins?: JoinContent[]
  /** `art` is a picture in src/art that gets one step closer to finished with every task. */
  story: { name: string; art: string; opening: string[]; tasks: StoryTask[]; passed: string; again: string[] }
}
