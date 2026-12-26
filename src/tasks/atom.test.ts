import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { bySymbol, byNumber, ELEMENTS, ideaOf, isElement, PACKS, packsFor } from '../content'
import type { AtomAsk, IdeaContent, Part } from '../content/types'
import { allOf, coreOf, planSession } from '../engine/planner'
import { seeded } from '../engine/random'
import { rebuild } from '../engine/schedule'
import { addDays } from '../engine/calendar'
import type { ItemId, Progress, ProgressMap, Session } from '../engine/types'
import { reportOn } from '../pages/parent/report'
import { shellsFor, nextShell, total } from './shells'
import { askTask, isRight, reviewAsk, showIdeas, type FillData, type MisfitData, type MistakeData, type OrderData } from './atom'
import type { ChooseData } from './choose/make'
import { challengeTasks, contextFor, reviewTask, showTasks } from './plan'
import type { SortData } from './sort/make'
import type { Task } from './types'

const DAY = '2027-03-01'
const PHASE_2 = PACKS.filter((p) => p.phase === 'inside-the-atom')
const PHASE_1 = PACKS.filter((p) => p.phase === 'periodic-table')
const IDEAS = PHASE_2.flatMap((p) => p.ideas)
const teach = (...items: ItemId[]): ProgressMap =>
  rebuild([{ id: 's', phase: 'x', learned: items.map((item, at) => ({ item, day: DAY, at })), answers: [], seen: [] } as unknown as Session])
const asksOf = (i: IdeaContent) => [...i.atom!.review.flat(), ...i.atom!.show]
const ALL_ASKS: [string, AtomAsk][] = [
  ...IDEAS.flatMap((i) => asksOf(i).map((a) => [i.id, a] as [string, AtomAsk])),
  ...PHASE_2.flatMap((p) => p.story.tasks.flatMap((t) => ('ask' in t ? [[t.item, t.ask] as [string, AtomAsk]] : []))),
]
const run = (ask: AtomAsk, item: string, seed = 1) => askTask(ask, item, seeded(seed))

describe('the numbers of protons, neutrons and electrons', () => {
  const rows = (file: string) => readFileSync(file, 'utf8').trim().split('\n').slice(1)
  it('match NIST for the first 20 elements, and no other element has any', () => {
    const nist = rows('data-sources/nist-isotopes.csv').map((r) => r.split(',').map(Number))
    for (const e of ELEMENTS) {
      const [best] = nist.filter(([n]) => n === e.number).sort((a, b) => b[2] - a[2])
      expect(e.neutrons, e.symbol).toBe(e.number <= 20 ? best[1] - e.number : undefined)
    }
    // Copied by hand from NIST, in case the file and the script are wrong together.
    expect(ELEMENTS.slice(0, 20).map((e) => e.neutrons)).toEqual([0, 2, 4, 5, 6, 6, 7, 8, 10, 10, 12, 12, 14, 14, 16, 16, 18, 22, 20, 20])
  })
})

describe('shells', () => {
  const FULL: Record<string, string> = { He: '2', Ne: '2,8', Ar: '2,8,8' }
  const known = (name: string) => ELEMENTS.find((e) => e.name === name)
  const walk = (v: any): any[] => (v && typeof v === 'object' ? [...(v.art && v.label ? [v] : []), ...Object.values(v).flatMap(walk)] : [])
  const familyOf = (label: string) => known(label)?.family

  it('match PubChem for the first 20 elements, and no other element has any', () => {
    const file = readFileSync('data-sources/pubchem-periodic-table.csv', 'utf8').trim().split('\n').slice(1).map((r) => r.split(','))
    for (const e of ELEMENTS) {
      if (e.number > 20) { expect(e.shells, e.symbol).toBeUndefined(); continue }
      const wrote = file.find((r) => Number(r[0]) === e.number)!.map((c) => c.replace(/"/g, '')).find((c) => /^(\[|1s)/.test(c))!
      const [, core, rest] = wrote.match(/^(?:\[(\w+)\])?(.*)$/)!
      const outside = [...rest.matchAll(/\d[sp](\d)/g)].reduce((n, m) => n + Number(m[1]), 0)
      expect(e.shells!.join(), e.symbol).toBe([core && FULL[core], outside].filter(Boolean).join())
      expect(total(e.shells!)).toBe(e.number)
    }
    // Written by hand, in case the file and the script are wrong together.
    expect(ELEMENTS.slice(0, 20).map((e) => e.shells!.join(''))).toEqual(['1', '2', '21', '22', '23', '24', '25', '26', '27', '28', '281', '282', '283', '284', '285', '286', '287', '288', '2881', '2882'])
  })
  it('fill in the order the task asks for', () => {
    for (const e of ELEMENTS.slice(0, 20)) {
      expect(shellsFor(e.number)).toEqual(e.shells)
      const now: number[] = []
      for (let i = 0; i < e.number; i++) { const s = nextShell(now); now[s - 1] = (now[s - 1] ?? 0) + 1 }
      expect(now).toEqual(e.shells)
    }
  })
  it('keep the row rule and the family secret for every one of the 20', () => {
    for (const e of ELEMENTS.slice(0, 20)) {
      const outside = e.shells!.at(-1)!
      expect(e.shells!.length, e.symbol).toBe(e.row)
      expect(e.family === 'fizzers', e.symbol).toBe(outside === 1 && e.symbol !== 'H')
      expect(e.family === 'grabbers', e.symbol).toBe(outside === 7)
      expect(e.family === 'loners', e.symbol).toBe(outside === 8 || e.symbol === 'He')
    }
  })
  it('start partly built only in ways that could happen, and need few enough taps', () => {
    const fills = [...ALL_ASKS.flatMap(([, a]) => (a.type === 'fill' ? [a] : [])), ...IDEAS.flatMap((i) => (i.atom!.lesson.try.kind === 'fill' ? [i.atom!.lesson.try] : []))]
    expect(fills.length).toBeGreaterThan(20)
    for (const { atom, from = [] } of fills) {
      const target = bySymbol(atom)!.shells!
      expect(from, atom).toEqual(shellsFor(total(from)))
      expect(total(target) - total(from), atom).toBeGreaterThan(0)
      expect(total(target) - total(from), atom).toBeLessThanOrEqual(12)
    }
    for (const [item, a] of ALL_ASKS) if (a.type === 'fill') expect((run(a, item).data as FillData).target).toEqual(bySymbol(a.atom)!.shells)
    for (const [, a] of ALL_ASKS) for (const [, name, n] of a.type === 'fill' ? a.prompt.matchAll(/(\w+) has (\d+) electrons/g) : []) expect(known(name)!.number).toBe(Number(n))
  })
  it('have exactly one wrong shell to find, and a choice of at least two', () => {
    for (const [item, a] of ALL_ASKS) {
      if (a.type !== 'misfit') continue
      const d = run(a, item).data as MisfitData, target = bySymbol(a.atom)!.shells!
      expect(d.counts.flatMap((n, i) => (n === target[i] ? [] : [i + 1])), a.atom).toEqual([d.answer])
      expect(target.length).toBeGreaterThan(1)
      expect(Math.min(...d.counts)).toBeGreaterThan(0)
    }
  })
  it('are drawn as they are for the atom that is named', () => {
    for (const { art, label } of walk(PHASE_2)) if (/^(shells|outer|space):/.test(art) && known(label)) expect(art.split(':')[1], label).toBe(known(label)!.shells!.join())
  })
  it('agree with the numbers in each question', () => {
    for (const [, a] of ALL_ASKS) {
      if (a.type !== 'choose') continue
      const right = a.choices[0].label
      const inShell = a.prompt.match(/^(\w+) has (\d+) electrons\. How many are in shell (\d)/)
      if (inShell) { const e = known(inShell[1])!; expect(e.number).toBe(Number(inShell[2])); expect(right).toBe(String(e.shells![Number(inShell[3]) - 1])) }
      const row = a.prompt.match(/(\w+) is in row (\d).*How many shells/)
      if (row && known(row[1])) { expect(known(row[1])!.row).toBe(Number(row[2])); expect(right).toBe(row[2]) }
      const outside = a.prompt.match(/^(\w+) is a \w+\. How many electrons are outside/)
      if (outside) expect(right).toBe(String(known(outside[1])!.shells!.at(-1)))
      const drawn = /row/.test(a.prompt) && a.show?.match(/^shells:(.*)/)
      if (drawn) expect(right).toBe(`Row ${drawn[1].split(',').length}`)
    }
  })
  it('have one right picture: the family, the row, the full shell', () => {
    for (const [, a] of ALL_ASKS) {
      if (a.type !== 'choose' && a.type !== 'listen') continue
      const asked = `${a.type === 'listen' ? a.say : ''} ${a.type === 'choose' ? a.prompt : ''}`
      const family = asked.match(/(?:is a|Find the|Pick the) (fizzer|grabber|loner)\b/)
      if (family && familyOf(a.choices[0].label)) expect(a.choices.map((c) => familyOf(c.label) === `${family[1]}s`), asked).toEqual(a.choices.map((_, i) => i === 0))
      const layers = asked.match(/(?:has|with) (\d) shells/)
      if (layers && known(a.choices[0].label)) expect(a.choices.map((c) => known(c.label)!.shells!.length === Number(layers[1])), asked).toEqual(a.choices.map((_, i) => i === 0))
      if (/full shell 2|Shell 2 is full in one/.test(asked)) expect(a.choices.map((c) => known(c.label)!.shells![1] === 8), asked).toEqual(a.choices.map((_, i) => i === 0))
    }
  })
  it('never ask about bigger atoms, about 2 outside, or put hydrogen beside a fizzer', () => {
    const later = PHASE_2.filter((p) => p.order >= 9), said = JSON.stringify(later)
    for (const e of ELEMENTS.slice(20)) expect(said, e.name).not.toMatch(new RegExp(`\\b${e.name}\\b`, 'i'))
    for (const [item, a] of ALL_ASKS) {
      const text = JSON.stringify(a)
      if (/family/i.test(text)) expect(text).not.toMatch(/\b2 (electrons )?outside/)
      if (['in.fizzers', 'in.grabbers', 'in.loners'].includes(item)) expect(text).not.toMatch(/Hydrogen|"H"/)
    }
    expect(said).not.toMatch(/shell 3 is full|shell 3 holds|full shell 3/i)
    expect(said.replace(/"(art|show)":"[^"]*"/g, '')).not.toMatch(/2, 8, [1-7]\b/)
  })
})

describe('questions about atoms', () => {
  it('build orders that need work, have one right answer, and are small enough to tap', () => {
    for (const [item, ask] of ALL_ASKS) {
      if (ask.type !== 'order') continue
      const d = run(ask, item).data as OrderData, e = bySymbol(ask.atom)!
      expect(d.target, ask.prompt).toEqual({ p: e.number, n: e.neutrons, e: e.number })
      expect(isRight(d.start, d), ask.prompt).toBe(false)
      expect(isRight(d.target, d), ask.prompt).toBe(true)
      const parts = [...ask.shows] as Part[]
      for (const part of parts) for (const by of [-1, 1]) expect(isRight({ ...d.target, [part]: d.target[part] + by }, d), `${ask.prompt} ${part}${by}`).toBe(part === 'n' && !!ask.anyNeutrons)
      // What cannot be changed is right already, or does not matter.
      for (const part of parts) if (!ask.change.includes(part) && !(part === 'n' && ask.anyNeutrons)) expect(d.start[part]).toBe(d.target[part])
      expect(ask.change.reduce((n, part) => n + Math.abs(d.target[part] - d.start[part]), 0), ask.prompt).toBeLessThanOrEqual(18)
    }
  })
  it('say how many neutrons an order needs, unless they do not matter', () => {
    for (const [item, ask] of ALL_ASKS) {
      if (ask.type !== 'order') continue
      const { card } = run(ask, item).data as OrderData
      const needed = ask.change.includes('n') && !ask.anyNeutrons
      if (needed) { expect(card.neutrons, ask.prompt).toBe(bySymbol(ask.atom)!.neutrons); expect(ask.prompt).toContain(`${card.neutrons} neutrons`) }
      for (const n of ask.prompt.match(/\d+ (?=neutrons)/g) ?? []) expect(Number(n)).toBe(bySymbol(ask.atom)!.neutrons)
      if (ask.anyNeutrons) { expect(card.neutrons).toBeNull(); expect(ask.from!.p).not.toBe(bySymbol(ask.atom)!.number) }
    }
  })
  it('have exactly one mistake to find, and name it', () => {
    for (const [item, ask] of ALL_ASKS) {
      if (ask.type !== 'mistake') continue
      const task = run(ask, item), d = task.data as MistakeData, e = bySymbol(ask.atom)!
      const wrong = ([...ask.shows] as Part[]).filter((p) => d.counts[p] !== (p === 'n' ? e.neutrons : e.number))
      expect(wrong, ask.atom).toEqual([d.answer])
      expect(ask.shows).toContain('n')
      expect(task.right.join(' ')).toMatch(ask.by < 0 ? /missing/ : /too many/)
    }
  })
  it('name atoms and numbers that agree with the element data', () => {
    for (const [, ask] of ALL_ASKS) {
      if (ask.type !== 'choose') continue
      const said = `${ask.prompt} ${ask.explain.text}`
      for (const [, name, n] of said.matchAll(/(\w+) is number (\d+)/g)) expect(bySymbol(ELEMENTS.find((e) => e.name === name)!.symbol)!.number).toBe(Number(n))
      const how = ask.prompt.match(/(\w+) (?:has|is number) (\d+).*How many (protons|electrons)/)
      if (how) { expect(ELEMENTS.find((e) => e.name === how[1])!.number).toBe(Number(how[2])); expect(ask.choices[0].label).toBe(how[2]) }
      const which = ask.prompt.match(/This has (\d+) protons/)
      if (which) { expect(ask.choices[0].label).toBe(byNumber(Number(which[1]))!.name); expect(ask.show).toMatch(new RegExp(`^atom:${which[1]},`)) }
      const change = ask.prompt.match(/Add a (proton|neutron) to (\w+)/)
      if (change) {
        const e = ELEMENTS.find((x) => x.name.toLowerCase() === change[2])!
        expect(ask.choices[0].label).toBe(change[1] === 'proton' ? byNumber(e.number + 1)!.name : `Still ${change[2]}`)
      }
    }
  })
  it('draw what each choice says', () => {
    const walk = (v: any): any[] => (v && typeof v === 'object' ? [...(v.art && v.label ? [v] : []), ...Object.values(v).flatMap(walk)] : [])
    for (const { art, label } of walk(PHASE_2)) {
      const nums = (label.match(/\d+/g) ?? []).map(Number)
      if (/^atom:|^scale:/.test(art) && nums.length) expect(art.split(':')[1].split(',').slice(0, 2).map(Number), label).toEqual(nums)
      if (label === 'Plus' || label === 'Proton') expect(art).toBe('part:p')
      if (label === 'Minus' || label === 'Electron') expect(art).toBe('part:e')
      if (label === 'Plain' || label === 'Neutron') expect(art).toBe('part:n')
    }
  })
  it('sort with something for both trays, and every tile its own name', () => {
    for (const [item, ask] of ALL_ASKS) {
      if (ask.type !== 'sort') continue
      const d = run(ask, item).data as SortData
      expect(new Set(d.tiles.map((t) => t.tray)).size).toBe(2)
      expect(new Set(d.tiles.map((t) => t.key)).size).toBe(d.tiles.length)
      expect(d.together).toBe(true)
    }
  })
  it('have choices that differ, and never give the answer away by its place', () => {
    for (const [item, ask] of ALL_ASKS) {
      if (ask.type !== 'choose' && ask.type !== 'listen') continue
      expect(new Set(ask.choices.map((c) => c.label)).size).toBe(ask.choices.length)
      const places = new Set(Array.from({ length: 40 }, (_, s) => (run(ask, item, s * 7919 + 1).data as ChooseData).options.findIndex((o) => o.id === '0')))
      expect(places.size).toBe(ask.choices.length)
    }
  })
  it('never put hydrogen in an atom with neutrons, or test the symbols of beryllium, boron or argon', () => {
    expect(ALL_ASKS.filter(([, a]) => (a.type === 'order' || a.type === 'mistake') && a.atom === 'H')).toEqual([])
    for (const [, a] of ALL_ASKS) if (a.type === 'choose') for (const c of a.choices) expect(['Be', 'B', 'Ar']).not.toContain(c.label)
  })
})

describe('remembering ideas', () => {
  const at = (p: Partial<Progress>) => ({ box: 1, longTerm: false, timesMissed: 0, answersApplied: 0, ...p })
  it('has a question for every box, and a different one straight after a miss', () => {
    for (const i of IDEAS) {
      expect(i.atom!.review).toHaveLength(5)
      for (const box of [1, 2, 3, 4, 5] as const) {
        expect(reviewAsk(i, at({ box }))).toBeTruthy()
        expect(reviewAsk(i, at({ box }))).not.toEqual(reviewAsk(i, at({ box, timesMissed: 1 })))
      }
      expect(reviewAsk(i, at({ box: 5, longTerm: true, answersApplied: 4 }))).not.toEqual(reviewAsk(i, at({ box: 5, longTerm: true, answersApplied: 5 })))
    }
  })
  const atomIn = (a: AtomAsk) => ('atom' in a ? bySymbol(a.atom)!.name : ELEMENTS.slice().reverse().find((e) => a.type === 'choose' && new RegExp(`\\b${e.name}\\b`, 'i').test(a.prompt))?.name)
  it('never asks about the same atom twice in a row, whatever is missed', () => {
    for (const i of IDEAS) for (let path = 0; path < 256; path++) {
      let p = at({}), last: string | undefined
      for (let step = 0; step < 8; step++) {
        const ask = reviewAsk(i, p), atom = atomIn(ask)
        if (atom) expect(atom, `${i.id} box ${p.box} after a ${path.toString(2)}`).not.toBe(last)
        last = atom
        const right = !!(path & (1 << step))
        p = right ? { ...p, answersApplied: p.answersApplied + 1, longTerm: p.box === 5, box: Math.min(5, p.box + 1) } : { ...p, answersApplied: p.answersApplied + 1, timesMissed: p.timesMissed + 1, longTerm: false, box: 1 }
      }
    }
  })
  it('uses an atom in box 4 that this idea has not used before', () => {
    for (const i of IDEAS) {
      const { review, show, lesson } = i.atom!
      const used = [...review.slice(0, 3).flat(), ...show].map(atomIn).concat(lesson.try.kind !== 'pick' ? bySymbol(lesson.try.atom)!.name : [])
      for (const a of review[3]) if (atomIn(a)) expect(used, i.id).not.toContain(atomIn(a))
    }
  })
})

describe('a day with new ideas', () => {
  const taughtBefore = PHASE_1.flatMap(allOf)
  it('teaches two at most, whatever the setting, and one when a parent chose one', () => {
    const sessions = [{ id: 'a', learned: taughtBefore.map((item, at) => ({ item, day: DAY, at })), answers: [], seen: [] }] as unknown as Session[]
    const progress = Object.fromEntries(Object.entries(rebuild(sessions)).map(([k, p]) => [k, { ...p, box: 5 as const, nextReview: '2028-01-01' }]))
    const plan = (newPerDay: number) => planSession({ today: addDays(DAY, 40), progress, sessions, packs: packsFor(['inside-the-atom']), passed: PHASE_1.map((p) => p.id), newPerDay }).learn
    expect([1, 2, 3].map((n) => plan(n))).toEqual([['in.nucleus'], ['in.nucleus', 'in.protons'], ['in.nucleus', 'in.protons']])
  })
  it('ends with 5 tasks of at least 3 kinds, covering each idea', () => {
    for (const pack of PHASE_2) for (const pace of [1, 2]) for (let from = 0; from < 4; from += pace) for (let seed = 1; seed <= 40; seed++) {
      const today = coreOf(pack).slice(from, from + pace)
      const tasks = showTasks(today, teach(...today), contextFor(teach(...today), DAY, seeded(seed * 7919)))
      expect(tasks).toHaveLength(5)
      expect(new Set(tasks.map((t) => t.type)).size, today.join()).toBeGreaterThanOrEqual(3)
      for (const id of today) expect(tasks.map((t) => t.item)).toContain(id)
      expect(new Set(tasks.map((t) => JSON.stringify(t.prompt) + JSON.stringify((t.data as any).say ?? ''))).size).toBe(5)
    }
    expect(showIdeas([IDEAS[0]], 99, seeded(1))).toHaveLength(5)
  })
  it('can mix elements and ideas on a day with nothing new', () => {
    for (let seed = 1; seed <= 60; seed++) {
      const ids = ['pt.He', 'in.protons', 'pt.Na', 'in.balance'], progress = teach(...taughtBefore, ...PHASE_2.flatMap(coreOf))
      const tasks = showTasks(ids, progress, contextFor(progress, DAY, seeded(seed)))
      expect(tasks).toHaveLength(5)
      for (const id of ids) expect(tasks.map((t) => t.item), String(seed)).toContain(id)
      for (const id of Object.keys(progress)) expect(reviewTask(id, progress, contextFor(progress, DAY, seeded(seed))).item).toBe(id)
    }
  })
})

describe('the Pack Challenges of Phase 2', () => {
  it('have 8 tasks of at least 4 kinds, that cover every idea', () => {
    for (const pack of PHASE_2) {
      const tasks: Task[] = challengeTasks(pack, contextFor({}, DAY, seeded(1)))
      expect(tasks).toHaveLength(8)
      expect(new Set(tasks.map((t) => t.type)).size).toBeGreaterThanOrEqual(4)
      expect(new Set(tasks.map((t) => t.item))).toEqual(new Set(coreOf(pack)))
      expect(tasks.map((t) => t.type)).toEqual(expect.arrayContaining(pack.order < 9 ? ['order', 'mistake'] : ['fill', 'misfit']))
    }
  })
})

describe('content for ideas', () => {
  it('is complete, and what a parent reads is there', () => {
    for (const pack of PHASE_2) {
      expect(pack.ideas.map((i) => i.id)).toEqual(coreOf(pack))
      expect(pack.ideas).toHaveLength(4)
    }
    for (const i of IDEAS) {
      expect(isElement(i.id)).toBe(false)
      expect(ideaOf(i.id)).toBe(i)
      expect(i.parentTip && i.askAloud.question && i.askAloud.listenFor && i.atom!.more.length).toBeTruthy()
      expect(i.atom!.lesson.look.slice(0, -1).every((f) => f.tap) && !i.atom!.lesson.look.at(-1)!.tap).toBe(true)
      expect(i.atom!.lesson.rule.lines.length).toBeLessThanOrEqual(2)
      expect(asksOf(i)).toHaveLength(15)
    }
  })
  it('keeps the word charge for "Tell me more"', () => {
    const said = JSON.stringify(PHASE_2.map((p) => ({ ...p, ideas: p.ideas.map((i) => ({ ...i, atom: { ...i.atom, more: [] } })) })))
    expect(said).not.toMatch(/charge/i)
  })
  it('never mentions electrons in the first pack', () => {
    expect(JSON.stringify(PHASE_2[0], (k, v) => (['more', 'parentTip', 'askAloud'].includes(k) ? undefined : v))).not.toMatch(/electron/i)
  })
})

describe('each phase is measured on its own', () => {
  const late = (item: string, n: number, right: boolean, from: number) => Array.from({ length: n }, (_, i) => ({ item, task: 'choose', step: 'remember', box: 4, right, chose: null, daysSinceSeen: 16, day: DAY, at: from + i }))
  const session = (id: string, answers: object[], challenge: object | null = null) => ({ id, phase: 'periodic-table', kind: 'play', localDay: DAY, start: 1, end: 2, activeSeconds: 60, completed: true, learned: [{ item: 'pt.He', day: DAY, at: 1 }, { item: 'in.protons', day: DAY, at: 2 }], seen: [], answers, challenge }) as unknown as Session
  const passed = PHASE_1.map((p, i) => session(`c${i}`, [], { pack: p.id, right: 8, total: 8, passed: true, at: i + 5 }))
  it('never adds their answers together', () => {
    const { phases } = reportOn([session('a', [...late('pt.He', 20, true, 10), ...late('in.protons', 6, false, 100)])], ['inside-the-atom'], DAY)
    expect(phases.map((p) => [p.sticking.right, p.sticking.total])).toEqual([[20, 20], [0, 6]])
    expect(phases.map((p) => Object.values(p.stages).reduce((a, b) => a + b))).toEqual([1, 1])
  })
  it('says a child is ready only with six packs passed and Phase 1 sticking, and only until it is opened', () => {
    const good = session('a', late('pt.He', 20, true, 10)), few = session('a', late('pt.He', 19, true, 10)), poor = session('a', [...late('pt.He', 15, true, 10), ...late('pt.He', 5, false, 100)])
    expect(reportOn([good, ...passed], [], DAY).ready).toBe('inside-the-atom')
    expect(reportOn([good, ...passed.slice(1)], [], DAY).ready).toBeNull()
    expect(reportOn([few, ...passed], [], DAY).ready).toBeNull()
    expect(reportOn([poor, ...passed], [], DAY).ready).toBeNull()
    expect(reportOn([good, ...passed], ['inside-the-atom'], DAY).ready).toBeNull()
  })
  it('shows nothing of Phase 2 for a child without it', () => {
    const r = reportOn([session('a', late('in.protons', 20, false, 10))], [], DAY)
    expect(r.phases.map((p) => [p.id, p.sticking.total])).toEqual([['periodic-table', 0]])
    expect(JSON.stringify(r.overview.next)).not.toContain('in.')
  })
})
