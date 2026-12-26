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

/** Proton, neutron, electron. `shows: 'pn'` draws an atom without mentioning electrons, because they are not taught yet. */
export type Part = 'p' | 'n' | 'e'
export type Shows = 'p' | 'pn' | 'pne'
export interface Choice { label: string; art?: string }

/** A question about atoms, as data. The first choice is always the right one, and is shuffled before it is shown. */
export type AtomAsk =
  | { type: 'choose'; prompt: string; show?: string; choices: Choice[]; explain: Line }
  | { type: 'listen'; say: string; choices: (Choice & { art: string; item?: ItemId })[]; explain: Line }
  | { type: 'sort'; prompt: string; trays: [string, string]; tiles: { label: string; art: string; tray: 0 | 1; reason: string }[] }
  /** Parts in `change` start at 0, or at `from`. The others are there already. */
  | { type: 'order'; prompt: string; atom: string; shows: Shows; change: Part[]; from?: Partial<Record<Part, number>>; anyNeutrons?: boolean }
  /** One part is out by one. The card says how the atom should be. */
  | { type: 'mistake'; atom: string; shows: Shows; part: Part; by: 1 | -1 }
  /** Put the electrons into shells, nearest first. `from` is what is there already. */
  | { type: 'fill'; prompt: string; atom: string; from?: number[]; explain?: Line }
  /** One shell is out by one. Shells count from 1. */
  | { type: 'misfit'; atom: string; shell: number; by: 1 | -1 }

/** Three short screens: look, try, the rule. */
export interface AtomLesson {
  look: { art: string; lines: Line[]; tap?: string }[]
  try:
    | { kind: 'pick'; ask: string; choices: (Choice & { art: string })[]; right: Line[]; wrong: Line }
    | { kind: 'build'; ask: string; atom: string; shows: Shows; change: Part[]; from?: Partial<Record<Part, number>>; anyNeutrons?: boolean; scale?: boolean; done: Line[] }
    | { kind: 'fill'; ask: string; atom: string; from?: number[]; done: Line[] }
  rule: { art: string; lines: Line[] }
}

export interface IdeaContent {
  id: ItemId
  title: string
  screens: { art: string; lines: Line[]; realName?: string }[]
  questions: IdeaQuestion[]
  askAloud: { question: string; listenFor: string }
  /** For an idea that is learned and measured like an element. The lists in `review` belong to boxes 1 to 5. */
  atom?: { lesson: AtomLesson; review: AtomAsk[][]; show: AtomAsk[]; more: Line[] }
  clue?: Line[]
  parentTip?: string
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
  | { ask: AtomAsk; item: ItemId }

export interface PackContent {
  id: string
  phase: string
  order: number
  title: string
  /** At most this many new items a day, whatever the parent's setting. */
  perDay?: number
  teach: TeachingStep[]
  elements: ElementContent[]
  ideas: IdeaContent[]
  sorts: SortContent[]
  problems: ProblemContent[]
  joins?: JoinContent[]
  /** `art` is a picture in src/art that gets one step closer to finished with every task. */
  story: { name: string; art: string; opening: string[]; tasks: StoryTask[]; passed: string; again: string[] }
}
