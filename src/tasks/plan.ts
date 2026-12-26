import { contentOf, ideaOf, PACKS } from '../content'
import { taskItem } from '../content/task-items'
import type { IdeaContent, PackContent } from '../content/types'
import type { Day } from '../engine/calendar'
import { TASKS_PER_SESSION } from '../engine/planner'
import { shuffle, type Random } from '../engine/random'
import { isWaiting } from '../engine/schedule'
import type { ItemId, ProgressMap } from '../engine/types'
import { child } from '../text/en'
import { askTask, reviewAsk, showIdeas } from './atom'
import { nameToSymbol, symbolToName, type ChooseData } from './choose/make'
import { makeProblem } from './fix/make'
import { makeJoin } from './join/make'
import { make as place } from './place/make'
import { makeSort } from './sort/make'
import { make as spell } from './spell/make'
import { generalTypes, taskType } from './registry'
import type { MakeContext, Task } from './types'

/** `extra` is for a pack tried before its lessons: its elements can be asked about too. */
export function contextFor(progress: ProgressMap, today: Day, random: Random, extra: ItemId[] = []): MakeContext {
  return {
    taught: [...new Set([...Object.keys(progress), ...extra])].filter((id) => contentOf(id)).map(taskItem),
    waiting: (id) => !!progress[id] && isWaiting(progress[id], today),
    random,
  }
}

export function ideaTask(idea: IdeaContent, turn: number, random: Random): Task<ChooseData> {
  const q = idea.questions[turn % idea.questions.length]
  const symbolItem = q.symbol ? taskItem(q.symbol) : null
  return {
    type: 'choose',
    item: idea.id,
    prompt: [q.prompt],
    right: [child.yes, q.explain.text],
    wrong: [child.notThisTime, q.explain.text],
    data: {
      show: symbolItem && { symbol: symbolItem.symbol, number: symbolItem.number },
      options: shuffle(q.options, random).map((o) => ({ ...o, item: null })),
      answer: q.answer,
    },
  }
}

/** Step 1. The question gets harder as the box goes up. */
export function reviewTask(id: ItemId, progress: ProgressMap, ctx: MakeContext): Task {
  const { box, longTerm, answersApplied } = progress[id]
  const idea = ideaOf(id)
  if (idea?.atom) return askTask(reviewAsk(idea, progress[id]), id, ctx.random)
  if (idea) return ideaTask(idea, longTerm ? answersApplied : box - 1, ctx.random)
  const item = taskItem(id)
  const question = box === 1 ? symbolToName(item, ctx, 3)
    : box === 2 ? nameToSymbol(item, ctx, 4)
    : box === 4 ? symbolToName(item, ctx, 4)
    : spell(item, { ...ctx, harder: box === 5 })
  return question ?? spell(item, ctx)
}

/** After the box 4 question, the tile goes home. This part is practice and does not count. */
export const followUp = (id: ItemId, box: number, ctx: MakeContext): Task | null =>
  box === 4 && contentOf(id) ? place(taskItem(id), { ...ctx, prompt: child.task.placeAlso(taskItem(id).name) }) : null

/**
 * Step 3. Tests only today's items, covers each new element, and mixes at least three kinds of task.
 */
export function showTasks(today: ItemId[], progress: ProgressMap, ctx: MakeContext, count = TASKS_PER_SESSION): Task[] {
  const items = today.filter((id) => contentOf(id)).map(taskItem)
  const atoms = shuffle(today.map(ideaOf).filter((i) => !!i?.atom), ctx.random) as IdeaContent[]
  const ideas = shuffle(today.map(ideaOf).filter((i) => !!i && !i.atom), ctx.random) as IdeaContent[]
  // Beside elements, each atom idea gets one task. On its own day, the ideas get them all.
  const tasks = showIdeas(atoms, items.length || ideas.length ? Math.min(atoms.length, Math.ceil(count / 2)) : count, ctx.random)

  // Two families can arrive on the same day. One of them is sorted.
  const [sort] = shuffle(PACKS.flatMap((p) => p.sorts).filter((s) => today.includes(s.needs)), ctx.random)
  const sorted = sort && makeSort(sort, items, ctx)
  if (sorted) tasks.push(sorted)
  else if (ideas.length) tasks.push(ideaTask(ideas.shift()!, 0, ctx.random))

  const join = PACKS.flatMap((p) => p.joins ?? []).find((j) => j.parts.some((id) => today.includes(id)))
  const joined = join && makeJoin(join, ctx)
  if (joined) tasks.push(joined)

  const used = new Set<string>()
  const typeUse: Record<string, number> = {}
  while (tasks.length < count) {
    const before = tasks.length
    for (const item of shuffle(items, ctx.random)) {
      if (tasks.length === count) break
      const types = shuffle(generalTypes, ctx.random).sort((a, b) => (typeUse[a.type] ?? 0) - (typeUse[b.type] ?? 0))
      for (const { type, make } of types) {
        if (used.has(item.id + type)) continue
        used.add(item.id + type)
        const task = make(item, ctx)
        if (!task) continue
        tasks.push(task)
        typeUse[type] = (typeUse[type] ?? 0) + 1
        break
      }
    }
    if (tasks.length === before) {
      const idea = ideas.shift()
      if (!idea) break
      tasks.push(ideaTask(idea, progress[idea.id]?.box ?? 0, ctx.random))
    }
  }
  return shuffle(tasks, ctx.random)
}

/** The 8 tasks of a Pack Challenge, in story order. */
export function challengeTasks(pack: PackContent, ctx: MakeContext): Task[] {
  return pack.story.tasks.map((t) => {
    if ('ask' in t) return askTask(t.ask, t.item, ctx.random)
    if ('problem' in t) {
      const problem = pack.problems.find((p) => p.id === t.problem)!
      return makeProblem(problem, taskItem(problem.item), ctx)
    }
    // A story can reuse the sort from an earlier pack.
    if ('sort' in t) return makeSort(PACKS.flatMap((p) => p.sorts).find((s) => s.id === t.sort)!, pack.elements.map((e) => taskItem(e.id)), ctx)
    if ('join' in t) return makeJoin(pack.joins!.find((j) => j.id === t.join)!, ctx)
    return taskType(t.type).make(taskItem(t.item), { ...ctx, prompt: t.prompt })
  }).filter((t) => t !== null)
}
