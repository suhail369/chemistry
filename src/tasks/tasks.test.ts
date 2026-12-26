import { describe, expect, it } from 'vitest'
import { sceneNames, storyNames } from '../art/scenes'
import { atomArt } from '../art/atoms'
import { shellArt } from '../art/shells'
import { ELEMENTS, getElement, isElement, PACKS as ALL } from '../content'
import { taskItem } from '../content/task-items'
import { SOURCES } from '../content/sources'
import type { PackContent } from '../content/types'
import { allOf, coreOf, nextToLearn } from '../engine/planner'
import { seeded } from '../engine/random'
import { rebuild } from '../engine/schedule'
import type { ItemId, ProgressMap, Session } from '../engine/types'
import * as text from '../text/en'
import { CELL_COUNT, type PlaceData } from './place/make'
import type { ChooseData } from './choose/make'
import type { FixData } from './fix/make'
import type { MatchData } from './match/make'
import { makeJoin, resultsOf, type JoinData } from './join/make'
import type { SortData } from './sort/make'
import type { SpellData } from './spell/make'
import { challengeTasks, contextFor, followUp, reviewTask, showTasks } from './plan'
import type { Option, Task } from './types'

/** Elements only. The ideas of Phase 2 are tested in atom.test.ts. */
const PACKS = ALL.filter((p) => p.phase === 'periodic-table')

const DAY = '2026-12-26'
const teach = (...items: ItemId[]): ProgressMap =>
  rebuild([{ id: 's', phase: 'periodic-table', learned: items.map((item, at) => ({ item, day: DAY, at })), answers: [], seen: [] } as unknown as Session])

/** Works out the right answers from the facts, without looking at the answer the task claims. */
function rightAnswers(task: Task): string[] {
  const d = task.data as any
  const same = (o: Option) => o.item === task.item
  switch (task.type) {
    case 'match': return (d as MatchData).targets.filter((t) => PACKS.flatMap((p) => p.elements).flatMap((e) => e.pictures).find((p) => p.art === t.art && p.label === t.label)!.fits.includes(task.item)).map((t) => t.id)
    case 'join': {
      // Only the two parts may be able to make it, so there is one right pair.
      const join = PACKS.flatMap((p) => p.joins ?? []).find((j) => j.art === d.art)!
      const could = (d as JoinData).tiles.map((t) => t.item).filter((i) => join.parts.includes(i) || join.fits.includes(i))
      return could.length === 2 && join.parts.every((p) => could.includes(p)) ? ['pair'] : []
    }
    case 'fix': { const p = PACKS.flatMap((x) => x.problems).find((x) => x.item === task.item && x.art === d.art)!; return (d as FixData).options.filter((o) => p.fits.includes(o.item!)).map((o) => o.id) }
    case 'choose': return (d as ChooseData).options.filter((o) => (o.item ? same(o) : o.id === d.answer)).map((o) => o.id)
    case 'listen': return d.options.filter(same).map((o: Option) => o.id)
    case 'place': { const e = getElement(task.item); return (d as PlaceData).cells.filter((c) => c.row === e.row && c.col === e.col).map((c) => `${c.row},${c.col}`) }
    case 'spell': return [d.answer]
    case 'build': return [String(d.target)]
    default: return []
  }
}

const itemsShown = (task: Task): ItemId[] => {
  const d = task.data as any
  return [task.item, ...(d.options ?? d.targets ?? d.tiles ?? []).map((o: any) => o.item).filter(Boolean)]
}

function checkFair(task: Task, taught: ItemId[]) {
  const label = `${task.type} ${task.item}`
  for (const id of itemsShown(task)) expect(taught, label).toContain(id)
  if (task.type === 'sort') {
    const trays = (task.data as SortData).tiles.map((t) => t.tray)
    expect(new Set(trays).size, label).toBe(2)
    return
  }
  expect(rightAnswers(task), label).toHaveLength(1)
  const d = task.data as any
  if (typeof d.answer === 'string' && task.type !== 'spell') expect(rightAnswers(task)).toEqual([d.answer])
  if (task.type === 'spell') {
    const s = d as SpellData
    expect(new Set(s.tiles).size, label).toBe(s.tiles.length)
    for (const l of s.answer) expect(s.tiles).toContain(l)
  }
}

/** Packs open in order, so everything in the earlier packs has been taught. */
const before = (pack: PackContent): ItemId[] => PACKS.filter((p) => p.order < pack.order).flatMap(allOf)

/** Every state a child can be in while learning, at 1, 2 or 3 new elements a day. */
const pathways = PACKS.flatMap((pack) => [1, 2, 3].flatMap((pace) => {
  const days: { today: ItemId[]; met: ItemId[] }[] = []
  let met: ItemId[] = before(pack)
  for (;;) {
    const today = nextToLearn(pack, teach(...met), pace)
    if (!today.length) return days
    met = [...met, ...today]
    days.push({ today, met })
  }
}))

describe('show what you know', () => {
  it('is always 5 fair tasks of at least 3 kinds, covering every new element', () => {
    for (const { today, met } of pathways) for (let seed = 1; seed <= 60; seed++) {
      const tasks = showTasks(today, teach(...met), contextFor(teach(...met), DAY, seeded(seed * 7919)))
      expect(tasks, met.join()).toHaveLength(5)
      expect(new Set(tasks.map((t) => t.type)).size, met.join()).toBeGreaterThanOrEqual(3)
      for (const id of today.filter((i) => PACKS.some((p) => coreOf(p).includes(i)))) expect(tasks.flatMap(itemsShown)).toContain(id)
      for (const t of tasks) checkFair(t, met)
    }
  })
  it('never offers hydrogen or neon for a floating balloon', () => {
    const all = teach(...coreOf(PACKS[0]))
    for (let seed = 1; seed <= 200; seed++) for (const t of showTasks(['pt.He'], all, contextFor(all, DAY, seeded(seed)))) {
      if (t.type !== 'fix') continue
      const shown = (t.data as FixData).options.map((o) => o.item)
      expect(shown).not.toContain('pt.H')
      expect(shown).not.toContain('pt.Ne')
    }
  })
})

describe('remember', () => {
  it('asks a fair question for every item in every box, however few are taught', { timeout: 30000 }, () => {
    for (const { met } of pathways) { const known = teach(...met); for (const id of met) for (const box of [1, 2, 3, 4, 5] as const) for (let seed = 1; seed <= 12; seed++) {
      const progress = { ...known, [id]: { ...known[id], box } }
      const ctx = contextFor(progress, DAY, seeded(seed * 104729))
      checkFair(reviewTask(id, progress, ctx), met)
      const extra = followUp(id, box, ctx)
      if (extra) { expect(box).toBe(4); checkFair(extra, met) }
    } }
  })
  it('gives 3 options in box 1 and 4 in box 2 once enough is taught', () => {
    const all = teach(...coreOf(PACKS[0]))
    const count = (box: 1 | 2) => { const p = { ...all, 'pt.He': { ...all['pt.He'], box } }; return (reviewTask('pt.He', p, contextFor(p, DAY, seeded(1))).data as ChooseData).options.length }
    expect([count(1), count(2)]).toEqual([3, 4])
  })
  it('prefers wrong options that are not waiting out a long gap', () => {
    const all = teach(...coreOf(PACKS[0]))
    all['pt.H'] = { ...all['pt.H'], box: 4, nextReview: '2027-01-10' }
    for (let seed = 1; seed < 50; seed++) {
      const t = reviewTask('pt.He', all, contextFor(all, DAY, seeded(seed)))
      expect(itemsShown(t)).not.toContain('pt.H')
    }
  })
})

describe('putting a tile home', () => {
  it('offers 6 cells that never touch', () => {
    const all = teach(...coreOf(PACKS[0]))
    for (const pack of PACKS) for (const id of coreOf(pack)) for (let seed = 1; seed <= 40; seed++) {
      const { cells } = followUp(id, 4, contextFor(all, DAY, seeded(seed)))!.data as PlaceData
      expect(cells).toHaveLength(CELL_COUNT)
      for (const a of cells) for (const b of cells) if (a !== b) expect(Math.max(Math.abs(a.row - b.row), Math.abs(a.col - b.col))).toBeGreaterThanOrEqual(2)
    }
  })
})

describe('making something', () => {
  const salt = PACKS.flatMap((p) => p.joins ?? []).find((j) => j.id === 'salt')!
  it('waits until both parts have been taught, then offers them with two others', () => {
    const known = [...PACKS.slice(0, 2).flatMap(allOf), 'pt.Na']
    expect(makeJoin(salt, contextFor(teach(...known), DAY, seeded(1)))).toBeNull()
    const task = makeJoin(salt, contextFor(teach(...known, 'pt.Cl'), DAY, seeded(1)))!
    expect(task.data.tiles).toHaveLength(4)
    checkFair(task, [...known, 'pt.Cl'])
  })
  it('comes up on the day the second part is taught', () => {
    const met = [...PACKS.slice(0, 2).flatMap(allOf), 'pt.Na', 'pt.idea.fizzers', 'pt.Cl', 'pt.idea.grabbers']
    for (let seed = 1; seed <= 30; seed++) expect(showTasks(['pt.Cl', 'pt.idea.grabbers'], teach(...met), contextFor(teach(...met), DAY, seeded(seed))).map((t) => t.type)).toContain('join')
  })
  it('counts each part on its own', () => {
    expect(resultsOf(['pt.Na', 'pt.Cl'], ['pt.Cl', 'pt.Na']).every((r) => r.right)).toBe(true)
    expect(resultsOf(['pt.Na', 'pt.Cl'], ['pt.He', 'pt.Na'])).toEqual([{ item: 'pt.Na', right: true, chose: null }, { item: 'pt.Cl', right: false, chose: 'pt.He' }])
    expect(resultsOf(['pt.Na', 'pt.Cl'], ['pt.He', 'pt.C']).map((r) => r.chose)).toEqual(['pt.He', 'pt.C'])
  })
})

describe('Pack Challenge', () => {
  it('has 8 fair, mixed tasks that cover all five elements', () => {
    for (const pack of PACKS) for (let seed = 1; seed <= 60; seed++) {
      const taught = [...before(pack), ...allOf(pack)]
      const tasks = challengeTasks(pack, contextFor(teach(...taught), DAY, seeded(seed)))
      expect(tasks).toHaveLength(8)
      expect(new Set(tasks.map((t) => t.type)).size).toBeGreaterThanOrEqual(5)
      for (const id of coreOf(pack)) expect(tasks.map((t) => t.item)).toContain(id)
      for (const t of tasks) checkFair(t, taught)
    }
  })
  it('is just as fair before any lesson, for a child finding their starting point', () => {
    for (const pack of PACKS) for (let seed = 1; seed <= 30; seed++) {
      const known = PACKS.filter((p) => p.order < pack.order).flatMap(coreOf)
      const tasks = challengeTasks(pack, contextFor(teach(...known), DAY, seeded(seed), coreOf(pack)))
      expect(tasks).toHaveLength(8)
      for (const id of coreOf(pack)) expect(tasks.map((t) => t.item)).toContain(id)
      for (const t of tasks) checkFair(t, [...known, ...coreOf(pack)])
    }
  })
  it('still has 8 tasks when every element is waiting out a long gap', () => {
    for (const pack of PACKS) for (let seed = 1; seed <= 20; seed++) {
      const taught = [...before(pack), ...allOf(pack)]
      const progress = teach(...taught)
      for (const id of taught) progress[id] = { ...progress[id], box: 4, nextReview: '2027-01-10' }
      const tasks = challengeTasks(pack, contextFor(progress, DAY, seeded(seed)))
      expect(tasks).toHaveLength(8)
      for (const t of tasks) checkFair(t, taught)
    }
  })
})

describe('content', () => {
  it('is complete for every element in a pack', () => {
    for (const pack of PACKS) {
      expect(pack.elements.map((e) => e.id).sort()).toEqual(coreOf(pack).sort())
      expect(pack.ideas.map((i) => i.id).sort()).toEqual(pack.teach.flatMap((t) => [...(t.before ?? []), ...(t.after ?? [])]).sort())
      for (const e of pack.elements) {
        expect(getElement(e.id).symbol).toBe(e.symbol)
        expect(e.pictures[0].fits).toContain(e.id)
        expect(e.more.length && e.decoys.length >= 4 && e.parentTip).toBeTruthy()
        expect(taskItem(e.id).name).toBeTruthy()
      }
      for (const i of pack.ideas) for (const q of i.questions) expect(q.options.filter((o) => o.id === q.answer)).toHaveLength(1)
    }
  })
  it('gives every element a memory clue that uses its symbol', () => {
    for (const e of PACKS.flatMap((p) => p.elements)) {
      expect(e.clue.length, e.symbol).toBeGreaterThan(0)
      expect(e.clue.map((l) => l.text).join(' '), e.symbol).toContain(`[${e.symbol}]`)
    }
  })
  it('sorts into trays that agree with the element data', () => {
    const really: Record<string, (id: ItemId) => boolean> = {
      loners: (id) => getElement(id).family === 'loners',
      metals: (id) => getElement(id).kind === 'metal',
      fizzers: (id) => getElement(id).family === 'fizzers',
      grabbers: (id) => getElement(id).family === 'grabbers',
    }
    const taught = PACKS.flatMap(allOf).filter(isElement)
    for (const s of PACKS.flatMap((p) => p.sorts)) {
      expect(really[s.id], s.id).toBeTruthy()
      expect([...s.members].sort(), s.id).toEqual(taught.filter(really[s.id]).sort())
    }
  })
  it('has a drawing for every picture', () => {
    const walk = (v: any): string[] => (v && typeof v === 'object' ? Object.entries(v).flatMap(([k, x]) => (k === 'art' ? [x as string] : k === 'story' ? [] : walk(x))) : [])
    // An `art` can also name a group of pictures, in a question.
    expect(walk(ALL).filter((a) => typeof a === 'string' && !sceneNames.includes(a) && !atomArt(a) && !shellArt(a))).toEqual([])
    expect(ALL.map((p) => p.story.art).filter((a) => !storyNames.includes(a))).toEqual([])
  })
  it('gives every fact a known source', () => {
    const walk = (v: any): any[] => (v && typeof v === 'object' ? [...(typeof v.source === 'string' ? [v] : []), ...Object.values(v).flatMap(walk)] : [])
    const facts = walk(ALL)
    expect(facts.length).toBeGreaterThan(40)
    for (const f of facts) expect(SOURCES[f.source], f.text).toBeTruthy()
  })
})

describe('simple words', () => {
  const PARENT_ONLY = new Set(['parentTip', 'askAloud', 'source', 'id', 'art', 'item', 'type', 'phase', 'needs', 'members', 'neither', 'fits', 'decoys', 'symbol'])
  const strings = (v: unknown, key = ''): string[] => {
    if (PARENT_ONLY.has(key)) return []
    if (typeof v === 'string') return [v]
    if (typeof v === 'function') {
      // The longest element name, so every other name fits too.
      const samples = [['oxygen', 'oxygen', 'oxygen'], ['He', 'helium'], [8, 'oxygen'], [2, 'helium', 'x']] as unknown[][]
      return samples.flatMap((args) => { try { return [String((v as (...a: unknown[]) => string)(...args))] } catch { return [] } })
    }
    if (v && typeof v === 'object') return Object.entries(v).flatMap(([k, x]) => strings(x, Array.isArray(v) ? key : k))
    return []
  }
  const all = [...strings(text.child), ...strings(ALL)]
  it('keeps every sentence for children to 10 words', () => {
    expect(all.length).toBeGreaterThan(200)
    const long = all.flatMap((t) => t.split(/(?<=[.!?])\s+/)).filter((s) => s.trim().split(/\s+/).length > 10)
    expect(long).toEqual([])
  })
  it('avoids the words the brief rules out', () => {
    const never = /valenc|isotope|electronegativ|atomic mass|mass number|oxidation|compound|\bions?\b|orbital|impossible|mostly empty/i
    expect(all.filter((t) => never.test(t))).toEqual([])
    // Words from Phase 2 stay out of everything a child sees before it is opened.
    const { atom: _, ...before } = text.child
    expect([...strings(before), ...strings(PACKS)].filter((t) => /electron|nucleus|neutron/i.test(t))).toEqual([])
  })
  it('uses names from the element data only', () => {
    expect(ELEMENTS.find((e) => e.symbol === 'Al')!.name).toBe('Aluminium')
  })
})

describe('the metals sort', () => {
  it('never asks about silicon, which is almost a metal', () => {
    const sort = PACKS.flatMap((p) => p.sorts).find((s) => s.id === 'metals')!
    const between = PACKS.flatMap(allOf).filter(isElement).filter((id) => getElement(id).kind === 'between')
    expect(between).toEqual(['pt.Si'])
    expect(sort.neither).toEqual(between)
  })
})
