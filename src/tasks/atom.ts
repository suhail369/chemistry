import { bySymbol } from '../content'
import type { AtomAsk, IdeaContent, Part, Shows } from '../content/types'
import { shuffle, type Random } from '../engine/random'
import type { ItemId } from '../engine/types'
import { child } from '../text/en'
import type { ChooseData } from './choose/make'
import type { ListenData } from './listen/make'
import type { SortData } from './sort/make'
import { total } from './shells'
import type { Task } from './types'

export type Counts = Record<Part, number>
export interface Card { symbol: string; number: number; name: string; neutrons: number | null }

export interface OrderData {
  card: Card
  shows: Shows
  change: Part[]
  start: Counts
  target: Counts
  /** The number of neutrons does not matter, because it does not change the element. */
  anyNeutrons: boolean
}
export interface MistakeData {
  card: Card
  shows: Shows
  counts: Counts
  answer: Part
}

export interface FillData { number: number; target: number[]; from: number[] }
export interface MisfitData { card: Card; counts: number[]; answer: number }

const PARTS: Part[] = ['p', 'n', 'e']
const t = child.atom

/** What one atom of this element is made of: as many electrons as protons, and the most common number of neutrons. */
export function atomOf(symbol: string): Counts {
  const e = bySymbol(symbol)
  if (e?.neutrons === undefined) throw new Error(`No neutrons known for ${symbol}`)
  return { p: e.number, n: e.neutrons, e: e.number }
}
export function shellsOf(symbol: string): number[] {
  const shells = bySymbol(symbol)?.shells
  if (!shells) throw new Error(`No shells known for ${symbol}`)
  return [...shells]
}
export function startOf(ask: { atom: string; change: Part[]; from?: Partial<Counts> }): Counts {
  const target = atomOf(ask.atom)
  const start = (part: Part) => ask.from?.[part] ?? (ask.change.includes(part) ? 0 : target[part])
  return { p: start('p'), n: start('n'), e: start('e') }
}
export const isRight = (now: Counts, ask: { target: Counts; shows: Shows; anyNeutrons?: boolean }) =>
  PARTS.every((part) => !ask.shows.includes(part) || (part === 'n' && ask.anyNeutrons) || now[part] === ask.target[part])

function cardOf(symbol: string, shows: Shows): Card {
  const e = bySymbol(symbol)!
  return { symbol, number: e.number, name: e.name.toLowerCase(), neutrons: shows.includes('n') ? e.neutrons! : null }
}

/** Turns a question from a pack into a task. */
export function askTask(ask: AtomAsk, item: ItemId, random: Random): Task {
  const base = { item, right: [child.yes], wrong: [child.notThisTime] }
  switch (ask.type) {
    case 'choose': {
      const options = ask.choices.map((c, i) => ({ id: String(i), item: null, ...c }))
      const lines = [ask.explain.text]
      return { ...base, type: 'choose', prompt: [ask.prompt], right: [child.yes, ...lines], wrong: [child.notThisTime, ...lines], data: { show: ask.show ? { art: ask.show } : null, options: shuffle(options, random), answer: '0' } satisfies ChooseData }
    }
    case 'listen': {
      const options = ask.choices.map((c, i) => ({ id: String(i), item: c.item ?? null, art: c.art, hint: c.label }))
      return { ...base, type: 'listen', prompt: [child.task.listen], right: [child.yes, ask.explain.text], wrong: [child.notThisTime, ask.explain.text], data: { say: ask.say, options: shuffle(options, random), answer: '0' } satisfies ListenData }
    }
    case 'sort':
      return { ...base, type: 'sort', prompt: [ask.prompt], data: { trays: ask.trays, together: true, tiles: shuffle(ask.tiles, random).map((x) => ({ item, key: x.label, symbol: '', number: 0, name: x.label, art: x.art, tray: x.tray, reason: x.reason })) } satisfies SortData }
    case 'order': {
      const target = atomOf(ask.atom), card = cardOf(ask.atom, ask.shows)
      const said = PARTS.filter((part) => ask.shows.includes(part) && (ask.anyNeutrons ? part === 'p' : ask.change.includes(part))).map((part) => t.count(part, target[part]))
      return {
        ...base, type: 'order', prompt: [ask.prompt], right: [child.yes, t.made(said)], wrong: [child.notThisTime, t.needs(card.name, said)],
        data: { card: ask.anyNeutrons ? { ...card, neutrons: null } : card, shows: ask.shows, change: ask.change, start: startOf(ask), target, anyNeutrons: !!ask.anyNeutrons } satisfies OrderData,
      }
    }
    case 'mistake': {
      const counts = atomOf(ask.atom)
      counts[ask.part] += ask.by
      const why = t.wrongPart(ask.part, ask.by)
      return { ...base, type: 'mistake', prompt: [t.mistake(cardOf(ask.atom, ask.shows).name)], right: [child.yes, why], wrong: [child.notThisTime, why], data: { card: cardOf(ask.atom, ask.shows), shows: ask.shows, counts, answer: ask.part } satisfies MistakeData }
    }
    case 'fill': {
      const target = shellsOf(ask.atom), why = ask.explain ? [ask.explain.text] : [t.lastIn(target.length)]
      return { ...base, type: 'fill', prompt: [ask.prompt], right: [child.yes, ...why], wrong: [child.notThisTime, ...why], data: { number: total(target), target, from: ask.from ?? [] } satisfies FillData }
    }
    case 'misfit': {
      const counts = shellsOf(ask.atom), card = cardOf(ask.atom, 'p')
      counts[ask.shell - 1] += ask.by
      const why = t.wrongShell(ask.shell, ask.by)
      return { ...base, type: 'misfit', prompt: [t.misfit(card.name)], right: [child.yes, why], wrong: [child.notThisTime, why], data: { card, counts, answer: ask.shell } satisfies MisfitData }
    }
  }
}

/**
 * The question for an idea in this box. Each box has its own atoms, so box 4 always uses one not asked about before.
 * After a miss the next one in the list comes up, so the same atom is never asked twice in a row.
 */
export function reviewAsk(idea: IdeaContent, p: { box: number; longTerm: boolean; timesMissed: number; answersApplied: number }): AtomAsk {
  const list = idea.atom!.review[Math.max(1, p.box) - 1]
  return list[(p.timesMissed + (p.box === 5 ? p.answersApplied : 0)) % list.length]
}

/** Up to `count` tasks about today's ideas: each idea in turn, and the kind used least so far. */
export function showIdeas(ideas: IdeaContent[], count: number, random: Random): Task[] {
  const left = new Map(ideas.map((i) => [i, shuffle(i.atom!.show, random)]))
  const used: Record<string, number> = {}
  const tasks: Task[] = []
  while (tasks.length < count && [...left.values()].some((l) => l.length)) {
    for (const idea of ideas) {
      const asks = left.get(idea)!
      if (tasks.length === count || !asks.length) continue
      const [next] = [...asks].sort((a, b) => (used[a.type] ?? 0) - (used[b.type] ?? 0))
      asks.splice(asks.indexOf(next), 1)
      used[next.type] = (used[next.type] ?? 0) + 1
      tasks.push(askTask(next, idea.id, random))
    }
  }
  return tasks
}
