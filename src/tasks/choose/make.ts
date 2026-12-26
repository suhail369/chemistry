import { shuffle } from '../../engine/random'
import { child } from '../../text/en'
import { pickOthers, safePicture } from '../options'
import type { MakeContext, Option, Task, TaskItem } from '../types'

export interface ChooseData {
  /** What the question shows above the options. */
  show: { symbol?: string; number?: number; art?: string; label?: string } | null
  options: Option[]
  answer: string
}

const answerText = (item: TaskItem) => ({
  right: [child.yes, child.task.symbolIs(item.symbol, item.name)],
  wrong: [child.notThisTime, child.task.symbolIs(item.symbol, item.name)],
})

/** See the symbol, choose the picture and name. */
export function symbolToName(item: TaskItem, ctx: MakeContext, count = 3): Task<ChooseData> | null {
  const others = pickOthers(item, ctx, count - 1)
  if (!others.length) return null
  const option = (i: TaskItem): Option => ({ id: i.id, item: i.id, label: i.name, art: (i === item ? item.pictures[0] : (safePicture(i, item) ?? i.pictures[0])).art })
  return {
    type: 'choose',
    item: item.id,
    prompt: [ctx.prompt ?? child.task.whichOneIs(item.symbol)],
    ...answerText(item),
    data: { show: { symbol: item.symbol, number: item.number }, options: shuffle([item, ...others], ctx.random).map(option), answer: item.id },
  }
}

/** See the picture and name, choose the symbol. */
export function nameToSymbol(item: TaskItem, ctx: MakeContext, count = 4): Task<ChooseData> | null {
  const others = pickOthers(item, ctx, count - 1)
  if (!others.length) return null
  return {
    type: 'choose',
    item: item.id,
    prompt: [ctx.prompt ?? child.task.whichSymbolIs(item.name)],
    ...answerText(item),
    data: {
      show: { art: item.pictures[0].art, label: item.name },
      options: shuffle([item, ...others], ctx.random).map((i) => ({ id: i.id, item: i.id, symbol: i.symbol })),
      answer: item.id,
    },
  }
}
