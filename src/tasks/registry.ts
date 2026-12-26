import type { TaskType } from './types'

/** Every folder in src/tasks with an index.tsx is a task type. New ones plug in without changing this file. */
const types = Object.values(import.meta.glob<TaskType>('./*/index.tsx', { eager: true, import: 'default' }))
export const generalTypes = types.filter((t) => t.general)
const byType = new Map(types.map((t) => [t.type, t]))

export function taskType(type: string): TaskType {
  const found = byType.get(type)
  if (!found) throw new Error(`No task type called ${type}`)
  return found
}
