import type { ItemId } from '../engine/types'
import type { TaskItem } from '../tasks/types'
import { contentOf, getElement, PACKS } from './index'

/** Turns an element into the plain shape that tasks understand. */
export function taskItem(id: ItemId): TaskItem {
  const e = getElement(id)
  const c = contentOf(id)
  if (!c) throw new Error(`${id} has no lesson yet`)
  return {
    id, name: e.name.toLowerCase(), symbol: e.symbol, number: e.number, row: e.row, col: e.col,
    pictures: c.pictures, decoys: c.decoys, match: { right: c.match.right.text, wrong: c.match.wrong.text },
  }
}

export const problemsFor = (id: ItemId) => PACKS.flatMap((p) => p.problems).filter((p) => p.item === id)
