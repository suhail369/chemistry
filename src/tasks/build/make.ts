import { child } from '../../text/en'
import type { MakeContext, Task, TaskItem } from '../types'

export interface BuildData {
  target: number
  name: string
}

/** Add protons until it becomes the element. */
export function make(item: TaskItem, ctx: MakeContext): Task<BuildData> {
  return {
    type: 'build',
    item: item.id,
    prompt: [ctx.prompt ?? child.task.build(item.name)],
    right: [child.yes, child.task.buildRight(item.number, item.name)],
    wrong: [child.notThisTime, child.task.buildWrong(item.number, item.name)],
    data: { target: item.number, name: item.name },
  }
}
