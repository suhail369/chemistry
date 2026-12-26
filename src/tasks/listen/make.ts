import { shuffle } from '../../engine/random'
import { child } from '../../text/en'
import { pickOthers } from '../options'
import type { MakeContext, Option, Task, TaskItem } from '../types'

export interface ListenData {
  say: string
  options: Option[]
  answer: string
}

/** Hear the name, tap the tile. */
export function make(item: TaskItem, ctx: MakeContext): Task<ListenData> | null {
  const others = pickOthers(item, ctx, 2)
  if (!others.length) return null
  return {
    type: 'listen',
    item: item.id,
    prompt: [child.task.listen],
    right: [child.yes, child.task.listenRight(item.name)],
    wrong: [child.notThisTime, child.task.listenWrong(item.name)],
    data: {
      say: child.task.find(item.name),
      options: shuffle([item, ...others], ctx.random).map((i) => ({ id: i.id, item: i.id, symbol: i.symbol })),
      answer: item.id,
    },
  }
}
