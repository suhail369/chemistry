import type { SortContent } from '../../content/types'
import { shuffle } from '../../engine/random'
import type { ItemId } from '../../engine/types'
import { child } from '../../text/en'
import type { MakeContext, Task, TaskItem } from '../types'

export interface SortData {
  trays: [string, string]
  tiles: { item: ItemId; symbol: string; number: number; name: string; tray: 0 | 1; reason: string }[]
}

/** Drop items into two trays. Always has at least one item for each tray. */
export function makeSort(sort: SortContent, focus: TaskItem[], ctx: MakeContext): Task<SortData> | null {
  const isIn = (i: TaskItem) => sort.members.includes(i.id)
  const taught = ctx.taught.filter((i) => !sort.neither?.includes(i.id))
  // An item waiting out a long gap is used only when a tray would have nothing without it.
  const pick = (list: TaskItem[]) => {
    const fresh = list.filter((i) => !ctx.waiting(i.id))
    if (!fresh.length) return shuffle(list, ctx.random).slice(0, 1)
    return shuffle(fresh, ctx.random).sort((a, b) => Number(focus.includes(b)) - Number(focus.includes(a))).slice(0, 2)
  }
  const chosen = [...pick(taught.filter(isIn)), ...pick(taught.filter((i) => !isIn(i)))]
  if (!chosen.some(isIn) || chosen.every(isIn)) return null
  return {
    type: 'sort',
    item: chosen[0].id,
    prompt: [ctx.prompt ?? sort.prompt],
    right: [child.yes],
    wrong: [child.notThisTime],
    data: {
      trays: sort.trays,
      tiles: shuffle(chosen, ctx.random).map((i) => ({
        item: i.id, symbol: i.symbol, number: i.number, name: i.name, tray: isIn(i) ? 0 : 1,
        reason: (isIn(i) ? sort.isYes : sort.isNo).replace('{item}', i.name.charAt(0).toUpperCase() + i.name.slice(1)),
      })),
    },
  }
}
