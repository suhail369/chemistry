import { ELEMENTS } from '../../content'
import { shuffle } from '../../engine/random'
import { child } from '../../text/en'
import type { MakeContext, Task, TaskItem } from '../types'

export interface Cell {
  row: number
  col: number
}

export interface PlaceData {
  tile: { symbol: string; number: number; name: string }
  cells: Cell[]
  answer: Cell
}

export const CELL_COUNT = 6
const apart = (a: Cell, b: Cell) => Math.max(Math.abs(a.row - b.row), Math.abs(a.col - b.col)) >= 2

/** Put the tile back in one of 6 highlighted cells. Cells never touch, so each has room for a big target. */
export function make(item: TaskItem, ctx: MakeContext): Task<PlaceData> {
  const answer = { row: item.row, col: item.col }
  const near = (c: Cell) => Math.abs(c.row - answer.row) + Math.abs(c.col - answer.col) / 3
  const candidates = shuffle(ELEMENTS.filter((e) => e.row <= 7), ctx.random).sort((a, b) => Math.floor(near(a) / 3) - Math.floor(near(b) / 3))
  const cells: Cell[] = [answer]
  for (const { row, col } of candidates) {
    if (cells.length === CELL_COUNT) break
    if (cells.every((c) => apart(c, { row, col }))) cells.push({ row, col })
  }
  return {
    type: 'place',
    item: item.id,
    prompt: [ctx.prompt ?? child.task.place(item.name)],
    right: [child.task.placeRight(item.name)],
    wrong: [child.notThisTime, child.task.placeWrong(item.name)],
    data: { tile: { symbol: item.symbol, number: item.number, name: item.name }, cells: cells.sort((a, b) => a.row - b.row || a.col - b.col), answer },
  }
}
