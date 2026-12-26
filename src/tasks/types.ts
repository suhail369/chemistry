import type { ComponentType } from 'react'
import type { Random } from '../engine/random'
import type { ItemId } from '../engine/types'

/** Anything a task can be about. Elements today, molecules or reactions later. */
export interface TaskItem {
  id: ItemId
  name: string
  symbol: string
  number: number
  row: number
  col: number
  pictures: { art: string; label: string; fits: ItemId[] }[]
  match: { right: string; wrong: string }
  decoys: string[]
}

export interface Option {
  id: string
  /** Set when picking this option means picking another item. */
  item: ItemId | null
  label?: string
  symbol?: string
  art?: string
  /** Says what the picture is, for a screen reader, when writing it would give the answer away. */
  hint?: string
}

export interface Result {
  item: ItemId
  right: boolean
  chose: ItemId | null
}

export interface Task<D = unknown> {
  type: string
  /** What the task is mainly about. */
  item: ItemId
  prompt: string[]
  right: string[]
  wrong: string[]
  data: D
}

export interface MakeContext {
  /** Everything this child has been taught, and nothing else. */
  taught: TaskItem[]
  /** Items waiting out a long gap. Used as wrong options only when there is no other choice. */
  waiting: (id: ItemId) => boolean
  random: Random
  prompt?: string
  /** Box 5 asks a little more. */
  harder?: boolean
}

export interface ViewProps<D> {
  task: Task<D>
  /** null until the child has answered. */
  results: Result[] | null
  onAnswer: (results: Result[]) => void
}

export interface TaskType<D = any> {
  type: string
  /** Can be picked for any item in "Show what you know". */
  general: boolean
  /** The task is about the symbol, so a miss is followed by the memory clue. */
  clue?: boolean
  /** Returns null when this child has not been taught enough for a fair question. */
  make: (item: TaskItem, ctx: MakeContext) => Task<D> | null
  View: ComponentType<ViewProps<D>>
}
