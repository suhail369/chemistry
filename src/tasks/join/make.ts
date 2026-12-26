import type { JoinContent } from '../../content/types'
import { shuffle } from '../../engine/random'
import type { ItemId } from '../../engine/types'
import { child } from '../../text/en'
import { pickOthers } from '../options'
import type { MakeContext, Result, Task } from '../types'

export interface JoinData {
  art: string
  parts: ItemId[]
  tiles: { item: ItemId; symbol: string; number: number; name: string }[]
}

/** Put the two items that join into the bowl. Anything else that would also work is left out. */
export function makeJoin(join: JoinContent, ctx: MakeContext): Task<JoinData> | null {
  const parts = ctx.taught.filter((i) => join.parts.includes(i.id))
  if (parts.length < join.parts.length) return null
  const others = pickOthers(parts[0], ctx, 2, (o) => !join.parts.includes(o.id) && !join.fits.includes(o.id))
  if (!others.length) return null
  return {
    type: 'join',
    item: join.parts[0],
    prompt: join.prompt,
    right: [child.yes, join.right.text],
    wrong: [child.notThisTime, join.wrong.text],
    data: {
      art: join.art,
      parts: join.parts,
      tiles: shuffle([...parts, ...others], ctx.random).map((i) => ({ item: i.id, symbol: i.symbol, number: i.number, name: i.name })),
    },
  }
}

/** One result for each part. A part that was left out is paired with what the child used instead. */
export function resultsOf(parts: ItemId[], chosen: ItemId[]): Result[] {
  const instead = chosen.filter((c) => !parts.includes(c))
  return parts.map((item) => (chosen.includes(item) ? { item, right: true, chose: null } : { item, right: false, chose: instead.shift() ?? null }))
}
