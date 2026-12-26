import type { ItemId } from '../engine/types'
import data from './periodic-table/elements.json'
import type { ElementContent, IdeaContent, PackContent } from './types'

/** In the order they appear across the table. The last two are the long rows below it. */
export const FAMILIES = ['fizzers', 'earth', 'middle', 'other', 'almost', 'nonmetals', 'grabbers', 'loners', 'top', 'bottom'] as const
export type Family = (typeof FAMILIES)[number]

export interface Element {
  id: ItemId
  number: number
  symbol: string
  name: string
  row: number
  col: number
  /** Null for elements 104 to 118, which nobody has been able to study properly. */
  family: Family | null
  kind: 'metal' | 'nonmetal' | 'between' | null
  /** In a normal room, at 25 °C. */
  state: State | null
  /** In °C, at normal pressure. Null when nobody has measured it well, or when `odd` says it does not happen. */
  melts: number | null
  boils: number | null
  odd?: 'neverFreezes' | 'neverMelts'
  /** In most atoms of this element. Only the first 20 have it, because no lesson uses the others. */
  neutrons?: number
  /** Electrons in each shell, nearest the middle first. The same 20 elements. */
  shells?: number[]
}
export type State = 'solid' | 'liquid' | 'gas'

export const ELEMENTS: Element[] = (data as Omit<Element, 'id'>[]).map((e) => ({ ...e, id: `pt.${e.symbol}` }))

/** Solid, liquid or gas at this many °C. Null means nobody knows yet. */
export function stateAt(e: Element, celsius: number): State | null {
  if (!e.state) return null
  if (e.melts === null && !e.odd) return null
  if (e.melts !== null && celsius < e.melts) return 'solid'
  if (e.boils === null) return null
  if (celsius >= e.boils) return 'gas'
  return e.odd === 'neverMelts' ? 'solid' : 'liquid'
}

const elementById = new Map(ELEMENTS.map((e) => [e.id, e]))

/** Adding a pack means adding a file to a phase's packs folder. Nothing here changes. `order` runs on from one phase to the next. */
export const PACKS: PackContent[] = Object.values(
  import.meta.glob<PackContent>('./*/packs/*.ts', { eager: true, import: 'default' }),
).sort((a, b) => a.order - b.order)

const FIRST_PHASE = 'periodic-table'
/** In order. A phase's number is its place here. */
export const PHASES = [FIRST_PHASE, 'inside-the-atom'] as const
export type Phase = (typeof PHASES)[number]

/** The packs one child can reach: the first phase, and any other that a parent has opened. */
export const packsFor = (phases: string[], packs = PACKS): PackContent[] => packs.filter((p) => p.phase === FIRST_PHASE || phases.includes(p.phase))

const contentById = new Map<ItemId, ElementContent>(PACKS.flatMap((p) => p.elements.map((e) => [e.id, e] as const)))
const ideaById = new Map<ItemId, IdeaContent>(PACKS.flatMap((p) => p.ideas.map((i) => [i.id, i] as const)))

export const getElement = (id: ItemId): Element => {
  const e = elementById.get(id)
  if (!e) throw new Error(`Unknown element ${id}`)
  return e
}
export const bySymbol = (symbol: string) => ELEMENTS.find((e) => e.symbol.toLowerCase() === symbol.toLowerCase())
export const byNumber = (n: number): Element | undefined => ELEMENTS[n - 1]
export const contentOf = (id: ItemId) => contentById.get(id)
export const ideaOf = (id: ItemId) => ideaById.get(id)
/** Counted and shown on its own: an element, or an idea from a later phase. The big ideas beside elements are not. */
export const isCounted = (id: ItemId) => elementById.has(id) || !!ideaById.get(id)?.atom
/** The first picture of its lesson. */
export const faceOf = (id: ItemId) => contentById.get(id)?.lesson.meet.art ?? ideaById.get(id)?.atom?.lesson.look[0].art
export const isElement = (id: ItemId) => elementById.has(id)
export const nameOf = (id: ItemId) => elementById.get(id)?.name.toLowerCase() ?? ideaById.get(id)?.title ?? id
