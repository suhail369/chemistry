import { problemsFor } from '../../content/task-items'
import type { ProblemContent } from '../../content/types'
import { shuffle } from '../../engine/random'
import { child } from '../../text/en'
import { pickOthers } from '../options'
import type { MakeContext, Option, Task, TaskItem } from '../types'

export interface FixData {
  art: string
  options: Option[]
  answer: string
}

/** Choose the item that solves a problem. Anything else that would solve it is left out. */
export function makeProblem(problem: ProblemContent, item: TaskItem, ctx: MakeContext): Task<FixData> | null {
  const others = pickOthers(item, ctx, 2, (o) => !problem.fits.includes(o.id))
  if (!others.length) return null
  return {
    type: 'fix',
    item: item.id,
    prompt: problem.prompt,
    right: [child.yes, problem.right.text],
    wrong: [child.notThisTime, problem.wrong.text],
    data: {
      art: problem.art,
      options: shuffle([item, ...others], ctx.random).map((i) => ({ id: i.id, item: i.id, symbol: i.symbol, label: i.name })),
      answer: item.id,
    },
  }
}

export const make = (item: TaskItem, ctx: MakeContext) => {
  const [problem] = problemsFor(item.id)
  return problem ? makeProblem(problem, item, ctx) : null
}
