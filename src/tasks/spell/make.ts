import { shuffle } from '../../engine/random'
import { child } from '../../text/en'
import type { MakeContext, Task, TaskItem } from '../types'

export interface SpellData {
  art: string
  name: string
  tiles: string[]
  answer: string
}

/** Tap letter tiles to spell the symbol. */
export function make(item: TaskItem, ctx: MakeContext): Task<SpellData> {
  const letters = [...item.symbol]
  // Harder: the same letters in the wrong size, such as "h" and "E".
  const swapped = letters.map((l) => (l === l.toUpperCase() ? l.toLowerCase() : l.toUpperCase()))
  const extra = item.decoys.filter((d) => !letters.includes(d) && !swapped.includes(d))
  const wrong = ctx.harder ? [...swapped, ...extra].slice(0, 6) : extra.slice(0, letters.length + 1)
  return {
    type: 'spell',
    item: item.id,
    prompt: [ctx.prompt ?? child.task.spell(item.name)],
    right: [child.yes, child.task.spellRight(item.symbol)],
    wrong: [child.notThisTime, child.task.spellWrong(item.symbol, item.name)],
    data: { art: item.pictures[0].art, name: item.name, tiles: shuffle([...letters, ...wrong], ctx.random), answer: item.symbol },
  }
}
