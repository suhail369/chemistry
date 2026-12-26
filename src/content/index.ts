import type { PackOutline } from '../engine/planner'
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
  state: 'solid' | 'liquid' | 'gas' | null
}

export const ELEMENTS: Element[] = (data as Omit<Element, 'id'>[]).map((e) => ({ ...e, id: `pt.${e.symbol}` }))
const elementById = new Map(ELEMENTS.map((e) => [e.id, e]))

/** Adding a pack means adding a file to the packs folder. Nothing here changes. */
export const PACKS: PackContent[] = Object.values(
  import.meta.glob<PackContent>('./periodic-table/packs/*.ts', { eager: true, import: 'default' }),
).sort((a, b) => a.order - b.order)

export const OUTLINES: PackOutline[] = PACKS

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
export const isElement = (id: ItemId) => elementById.has(id)
export const nameOf = (id: ItemId) => elementById.get(id)?.name.toLowerCase() ?? ideaById.get(id)?.title ?? id
