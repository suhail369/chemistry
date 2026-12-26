import { shuffle } from '../../engine/random'
import { child } from '../../text/en'
import { pickOthers, safePicture } from '../options'
import type { MakeContext, Option, Task, TaskItem } from '../types'

export interface MatchData {
  tile: { symbol: string; number: number; name: string }
  targets: Option[]
  answer: string
}

/** Drag the symbol to the real thing. */
export function make(item: TaskItem, ctx: MakeContext): Task<MatchData> | null {
  const others = pickOthers(item, ctx, 2, (o) => !!safePicture(o, item))
  if (!others.length) return null
  const target = (i: TaskItem): Option => {
    const p = i === item ? item.pictures[0] : safePicture(i, item)!
    return { id: i.id, item: i.id, art: p.art, label: p.label }
  }
  return {
    type: 'match',
    item: item.id,
    prompt: [ctx.prompt ?? child.task.match(item.symbol)],
    right: [child.yes, item.match.right],
    wrong: [child.notThisTime, item.match.wrong],
    data: {
      tile: { symbol: item.symbol, number: item.number, name: item.name },
      targets: shuffle([item, ...others], ctx.random).map(target),
      answer: item.id,
    },
  }
}
