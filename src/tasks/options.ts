import { shuffle } from '../engine/random'
import type { MakeContext, TaskItem } from './types'

/** Wrong options: only taught items, tempting ones first, and never one that is resting. */
export function pickOthers(item: TaskItem, ctx: MakeContext, count: number, allowed: (other: TaskItem) => boolean = () => true): TaskItem[] {
  const tempting = (o: TaskItem) => (o.symbol[0] === item.symbol[0] ? 0 : 1)
  const resting = (o: TaskItem) => (ctx.waiting(o.id) ? 1 : 0)
  return shuffle(ctx.taught.filter((o) => o.id !== item.id && allowed(o)), ctx.random)
    .sort((a, b) => resting(a) - resting(b) || tempting(a) - tempting(b))
    .slice(0, count)
}

/** A picture of `other` that would not also be a fair answer for `item`. */
export const safePicture = (other: TaskItem, item: TaskItem) => other.pictures.find((p) => !p.fits.includes(item.id))
