import { describe, expect, it } from 'vitest'
import { addDays, daysBetween, localDay, type Day } from './calendar'
import { challengeReady, endingFor, learnedOn, nextToLearn, planSession, type PackOutline } from './planner'
import { activity, needsHelp, overview, sticking } from './report'
import { dueItems, isWaiting, passedPacks, rebuild, stageOf } from './schedule'
import type { Answer, Session, Step } from './types'

const D0: Day = '2026-12-26'
let clock = 0
let ids = 0
const session = (day: Day, part: Partial<Session> = {}): Session => ({
  schemaVersion: 1, id: `s${ids++}`, phase: 'periodic-table', kind: 'play', deviceId: 'a', localDay: day,
  start: 0, end: 0, activeSeconds: 0, completed: true, learned: [], seen: [], answers: [], challenge: null, ...part,
})
const learned = (day: Day, ...items: string[]) => session(day, { learned: items.map((item) => ({ item, day, at: clock++ })) })
const ans = (day: Day, item: string, right: boolean, step: Step = 'remember', chose: string | null = null): Answer =>
  ({ item, task: 'choose', step, box: 0, right, chose, daysSinceSeen: null, day, at: clock++ })
const answered = (day: Day, ...answers: Answer[]) => session(day, { answers })

const PACK: PackOutline = {
  id: 'one',
  teach: [{ before: ['i1'], item: 'A', after: ['i2'] }, { item: 'B' }, { item: 'C' }, { item: 'D' }, { item: 'E', after: ['i3'] }],
}

describe('calendar', () => {
  it('uses the local day, not UTC', () => {
    expect(localDay(new Date(2026, 11, 26, 0, 5))).toBe('2026-12-26')
    expect(localDay(new Date(2026, 11, 26, 23, 55))).toBe('2026-12-26')
  })
  it('crosses months, years and clock changes', () => {
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01')
    expect(addDays('2027-03-27', 2)).toBe('2027-03-29')
    expect(daysBetween('2027-02-27', '2027-03-01')).toBe(2)
  })
})

describe('review schedule', () => {
  it('starts every new element in box 1, due tomorrow, whatever the same-day test says', () => {
    const p = rebuild([learned(D0, 'A'), answered(D0, ans(D0, 'A', false, 'show'))]).A
    expect([p.box, p.nextReview, p.timesMissed]).toEqual([1, addDays(D0, 1), 1])
  })

  it('climbs through 1, 3, 7, 16 and 35 days, then becomes long-term at 60', () => {
    const log = [learned(D0, 'A')]
    let day = D0
    const gaps: number[] = []
    for (let i = 0; i < 6; i++) {
      const due = rebuild(log).A.nextReview
      gaps.push(daysBetween(day, due))
      day = due
      log.push(answered(day, ans(day, 'A', true)))
    }
    expect(gaps).toEqual([1, 3, 7, 16, 35, 60])
    const p = rebuild(log).A
    expect([p.box, stageOf(p), daysBetween(day, p.nextReview)]).toEqual([5, 'longTerm', 60])
  })

  it('drops back to box 1 when wrong, and a same-day retry never lifts it', () => {
    const log = [learned(D0, 'A')]
    const d1 = addDays(D0, 1), d4 = addDays(D0, 4)
    log.push(answered(d1, ans(d1, 'A', true)), answered(d4, ans(d4, 'A', false), ans(d4, 'A', true, 'practice')))
    const p = rebuild(log).A
    expect([p.box, p.nextReview]).toEqual([1, addDays(d4, 1)])
  })

  it('takes long-term away after a miss', () => {
    const log = [learned(D0, 'A')]
    for (let i = 0; i < 6; i++) { const d = rebuild(log).A.nextReview; log.push(answered(d, ans(d, 'A', true))) }
    const d = rebuild(log).A.nextReview
    log.push(answered(d, ans(d, 'A', false)))
    expect(stageOf(rebuild(log).A)).toBe('learning')
  })

  it('does not lift boxes in a Pack Challenge, but a miss returns to box 1', () => {
    const d1 = addDays(D0, 1)
    const base = [learned(D0, 'A', 'B'), answered(d1, ans(d1, 'A', true), ans(d1, 'B', true))]
    const p = rebuild([...base, answered(d1, ans(d1, 'A', true, 'challenge'), ans(d1, 'B', false, 'challenge'))])
    expect([p.A.box, p.B.box, p.B.nextReview]).toEqual([2, 1, addDays(d1, 1)])
  })

  it('knows when an element is waiting out a long gap', () => {
    const log = [learned(D0, 'A')]
    for (let i = 0; i < 3; i++) { const d = rebuild(log).A.nextReview; log.push(answered(d, ans(d, 'A', true))) }
    const p = rebuild(log).A
    expect(p.box).toBe(4)
    expect(isWaiting(p, addDays(p.nextReview, -1))).toBe(true)
    expect(isWaiting(p, p.nextReview)).toBe(false)
  })

  it('counts opening a card as seeing the element, without moving its review', () => {
    const d = addDays(D0, 1)
    const before = learned(D0, 'A')
    const p = rebuild([before, session(d, { kind: 'explore', seen: [{ item: 'A', day: d, at: clock++ }] })]).A
    expect([p.lastSeen, p.nextReview]).toEqual([d, addDays(D0, 1)])
  })
})

describe('two devices', () => {
  const d1 = addDays(D0, 1)
  it('moves an element up once when both devices review it on the same day', () => {
    const p = rebuild([learned(D0, 'A'), answered(d1, ans(d1, 'A', true)), answered(d1, ans(d1, 'A', true))]).A
    expect([p.box, p.answersApplied]).toEqual([2, 2])
  })
  it('gives the same result in any order, and ignores a session delivered twice', () => {
    const log = [learned(D0, 'A', 'B'), answered(d1, ans(d1, 'A', true), ans(d1, 'B', false)), answered(d1, ans(d1, 'B', true, 'practice'))]
    expect(rebuild([...log].reverse())).toEqual(rebuild(log))
    expect(rebuild([...log, log[1]])).toEqual(rebuild(log))
  })
  it('keeps the first lesson when both devices teach the same element', () => {
    const p = rebuild([learned(D0, 'A'), answered(d1, ans(d1, 'A', true)), learned(d1, 'A')]).A
    expect(p.box).toBe(2)
  })
})

describe('planning a session', () => {
  const plan = (sessions: Session[], today: Day, newPerDay = 3) =>
    planSession({ today, sessions, progress: rebuild(sessions), packs: [PACK], passed: passedPacks(sessions), newPerDay })

  it('skips Remember on day 1 and brings the big ideas along', () => {
    expect(plan([], D0)).toEqual({ remember: [], learn: ['i1', 'A', 'i2', 'B', 'C'], tryPack: null })
    expect(plan([], D0, 1).learn).toEqual(['i1', 'A', 'i2'])
  })
  it('limits new elements by day, not by session', () => {
    expect(plan([learned(D0, 'i1', 'A', 'i2', 'B', 'C')], D0).learn).toEqual([])
    expect(plan([learned(D0, 'i1', 'A', 'i2')], D0).learn).toEqual(['B', 'C'])
  })
  it('picks up an idea that was cut off when the tab closed', () => {
    const progress = rebuild([learned(D0, 'i1', 'A', 'i2', 'B', 'C', 'D', 'E')])
    expect(nextToLearn(PACK, progress, 0)).toEqual(['i3'])
  })
  it('adds nothing new when more than 6 reviews are due', () => {
    const p = plan([learned(D0, 'i1', 'A', 'i2', 'B', 'C', 'D', 'i3')], addDays(D0, 1))
    expect(p.remember).toHaveLength(6)
    expect(p.learn).toEqual([])
  })
  it('asks missed elements first, then the most overdue', () => {
    const late = addDays(D0, 5)
    const log = [learned(D0, 'A', 'B', 'C'), answered(D0, ans(D0, 'C', false, 'show')), learned(addDays(D0, 2), 'D')]
    expect(dueItems(rebuild(log), late)).toEqual(['C', 'A', 'B', 'D'])
  })
  it('just carries on after a long absence', () => {
    const log = [learned(D0, 'A', 'B')]
    const back = addDays(D0, 90)
    expect(plan(log, back).remember).toEqual(['A', 'B'])
    log.push(answered(back, ans(back, 'A', true)))
    expect(rebuild(log).A.nextReview).toBe(addDays(back, 3))
  })
  it('opens the challenge only when all five were remembered on a later day', () => {
    const d1 = addDays(D0, 1)
    const all = ['A', 'B', 'C', 'D', 'E']
    const log = [learned(D0, 'i1', 'i2', 'i3', ...all), answered(d1, ...all.slice(0, 4).map((i) => ans(d1, i, true)))]
    expect(challengeReady(PACK, rebuild(log), d1)).toBe(false)
    log.push(answered(d1, ans(d1, 'E', true)))
    expect(challengeReady(PACK, rebuild(log), d1)).toBe(true)
    expect(endingFor({ remember: ['E'], learn: [], tryPack: null }, PACK, rebuild(log), d1)).toBe('challenge')
  })
  it('waits a day before another try after a missed challenge', () => {
    const d1 = addDays(D0, 1)
    const all = ['A', 'B', 'C', 'D', 'E']
    const log = [learned(D0, ...all), answered(d1, ...all.map((i) => ans(d1, i, true))), answered(d1, ans(d1, 'A', false, 'challenge'))]
    expect(challengeReady(PACK, rebuild(log), d1)).toBe(false)
    const d2 = addDays(d1, 1)
    log.push(answered(d2, ans(d2, 'A', true)))
    expect(challengeReady(PACK, rebuild(log), d2)).toBe(true)
  })
  it('says there is nothing left when today is done', () => {
    expect(endingFor({ remember: [], learn: [], tryPack: null }, PACK, rebuild([learned(D0, 'A')]), D0)).toBe('none')
  })
})

/** Another device may run a newer site, or a parent may not have opened a phase. */
describe('things this site does not know, or has not opened', () => {
  const d1 = addDays(D0, 1)
  const strange = ['in.a', 'in.b', 'in.c', 'in.d', 'in.e', 'in.f', 'in.g']
  const plan = (sessions: Session[], today: Day, packs = [PACK]) =>
    planSession({ today, sessions, progress: rebuild(sessions), packs, passed: passedPacks(sessions), newPerDay: 3 })

  it('never asks about them, and they never crowd out a lesson', () => {
    const log = [learned(D0, 'A', ...strange), answered(D0, ans(D0, 'in.a', false, 'show'))]
    expect(plan(log, d1)).toEqual({ remember: ['A'], learn: ['i1', 'i2', 'B', 'C', 'D'], tryPack: null })
    expect(endingFor(plan([learned(D0, ...strange)], d1, []), null, rebuild(log), d1)).toBe('none')
  })
  it('keeps their progress, so nothing is lost for the device that knows them', () => {
    expect(rebuild([learned(D0, 'A', 'in.a'), answered(d1, ans(d1, 'in.a', true))])['in.a'].box).toBe(2)
  })
  it('files each thing under its own phase, whichever session it was learned in', () => {
    const p = rebuild([learned(D0, 'pt.H', 'in.a'), { ...learned(D0, 'pt.He', 'in.b'), phase: 'inside-the-atom' }])
    expect(['pt.H', 'pt.He', 'in.a', 'in.b'].map((i) => p[i].phase)).toEqual(['periodic-table', 'periodic-table', 'inside-the-atom', 'inside-the-atom'])
  })
  it('leaves them out of what a parent reads', () => {
    const log = [learned(D0, 'A', 'in.a', 'in.b'), session(d1, {
      learned: [{ item: 'in.c', day: d1, at: clock++ }], challenge: { pack: 'in.pack-1', right: 8, total: 8, passed: true, at: clock++ },
      answers: [ans(d1, 'in.a', false, 'remember', 'in.b'), ans(d1, 'in.b', false, 'remember', 'in.a'), ans(d1, 'A', false, 'remember', 'in.a'), ans(d1, 'A', false, 'remember', 'in.a')],
    })]
    expect(overview({ sessions: log, today: d1, progress: rebuild(log), packs: [PACK], pack: PACK })).toMatchObject({ stages: { learning: 1, strong: 0, longTerm: 0 }, next: { kind: 'fine' } })
    expect(activity(log, [PACK]).map((s) => [s.learned, s.challenge])).toEqual([[['A'], null], [[], null]])
  })
  it('goes on to the next phase once it is opened, with earlier things still coming back', () => {
    const NEXT: PackOutline = { id: 'in.pack-1', teach: [{ item: 'in.a' }, { item: 'in.b' }] }
    const all = ['i1', 'A', 'i2', 'B', 'C', 'D', 'E', 'i3']
    const log = [learned(D0, ...all), answered(d1, ...all.slice(2).map((i) => ans(d1, i, true))), session(d1, { challenge: { pack: 'one', right: 8, total: 8, passed: true, at: clock++ } })]
    expect(plan(log, d1).learn).toEqual([])
    expect(plan(log, d1, [PACK, NEXT])).toEqual({ remember: ['i1', 'A'], learn: ['in.a', 'in.b'], tryPack: null })
  })
})

describe('parent overview', () => {
  const see = (sessions: Session[], today: Day) =>
    overview({ sessions, today, progress: rebuild(sessions), packs: [PACK], pack: PACK })

  it('counts elements but not ideas, and ignores exploring as a session', () => {
    const o = see([learned(D0, 'i1', 'A', 'B'), session(addDays(D0, 1), { kind: 'explore' })], addDays(D0, 1))
    expect(o.stages).toEqual({ learning: 2, strong: 0, longTerm: 0 })
    expect([o.lastPlayed, o.sessionsThisWeek]).toEqual([D0, 1])
  })
  it('names two elements that keep being mixed up', () => {
    const d1 = addDays(D0, 1)
    const o = see([learned(D0, 'A', 'B'), answered(d1, ans(d1, 'A', false, 'remember', 'B'), ans(d1, 'B', false, 'remember', 'A'))], d1)
    expect(o.next).toEqual({ kind: 'mixing', items: ['A', 'B'] })
  })
  it('names an element missed three times', () => {
    const log = [learned(D0, 'A')]
    for (let i = 1; i <= 3; i++) { const d = addDays(D0, i); log.push(answered(d, ans(d, 'A', false))) }
    expect(see(log, addDays(D0, 3)).next).toEqual({ kind: 'missed', item: 'A', times: 3 })
  })
  it('gently mentions a gap of five days', () => {
    expect(see([learned(D0, 'A')], addDays(D0, 5)).next).toEqual({ kind: 'away', days: 5 })
    expect(see([], D0).next).toEqual({ kind: 'start' })
  })
})

describe('trying a pack before its lessons', () => {
  const TWO: PackOutline = { id: 'two', teach: [{ item: 'F', before: ['i4'] }, { item: 'G' }] }
  const knew = (day: Day, pack: string, passed: boolean, ...items: string[]) =>
    session(day, { learned: items.map((item) => ({ item, day, at: clock++, box: 2 as const })), challenge: { pack, right: items.length, total: 8, passed, at: clock++ } })
  const plan = (sessions: Session[], today: Day, tryFirst = true) =>
    planSession({ today, sessions, progress: rebuild(sessions), packs: [PACK, TWO], passed: passedPacks(sessions), newPerDay: 3, tryFirst })

  it('offers the challenge first, then the next pack, and only for a pack nobody has started', () => {
    expect(plan([], D0)).toEqual({ remember: [], learn: [], tryPack: 'one' })
    expect(plan([knew(D0, 'one', true, 'A', 'B', 'C', 'D', 'E')], D0).tryPack).toBe('two')
    expect(plan([learned(D0, 'i1', 'A')], D0)).toEqual({ remember: [], learn: ['i2', 'B', 'C'], tryPack: null })
    expect(endingFor(plan([], D0), PACK, {}, D0)).toBe('try')
  })
  it('starts what they knew in box 2, and uses none of the daily limit', () => {
    const log = [knew(D0, 'one', false, 'A', 'B', 'C')]
    expect([rebuild(log).A.box, rebuild(log).A.nextReview]).toEqual([2, addDays(D0, 3)])
    expect(learnedOn(log, D0)).toEqual([])
    expect(plan(log, D0, false).learn).toEqual(['i1', 'i2', 'D', 'E', 'i3'])
  })
  it('never moves a box for something already learned', () => {
    const p = rebuild([learned(D0, 'A'), answered(addDays(D0, 1), ans(addDays(D0, 1), 'A', true)), answered(addDays(D0, 2), ans(addDays(D0, 2), 'A', false, 'try'))]).A
    expect([p.box, p.timesMissed]).toEqual([2, 1])
  })
  it('teaches the big ideas of a pack that was passed without lessons', () => {
    const log = [knew(D0, 'one', true, 'A', 'B', 'C', 'D', 'E')]
    expect(plan(log, D0, false).learn).toEqual(['i1', 'i2', 'i3'])
    log.push(learned(D0, 'i1', 'i2', 'i3'))
    expect(plan(log, D0, false).learn).toEqual(['i4', 'F', 'G'])
  })
})

describe('one child on the parent pages', () => {
  const late = (item: string, right: boolean, gap: number | null, step: Step = 'remember'): Answer => ({ ...ans(D0, item, right, step), daysSinceSeen: gap })

  it('measures remembering only on first answers after 16 days or more', () => {
    const log = [answered(D0, late('A', true, 16), late('B', false, 40), late('A', true, 15), late('A', true, null), late('A', false, 20, 'practice'), late('i1', true, 20), late('C', true, 20, 'show'))]
    expect(sticking(log, [PACK])).toEqual({ right: 2, total: 3, enough: false, share: 2 / 3 })
    const many = [answered(D0, ...Array.from({ length: 20 }, (_, i) => late('A', i < 16, 16)))]
    expect(sticking(many, [PACK])).toEqual({ right: 16, total: 20, enough: true, share: 0.8 })
    expect(sticking([], [PACK])).toMatchObject({ total: 0, share: 0 })
  })
  it('lists elements missed three times, the most missed first, until they are strong again', () => {
    const log = [learned(D0, 'A', 'B', 'C')]
    for (let i = 1; i <= 4; i++) { const d = addDays(D0, i); log.push(answered(d, ans(d, 'A', i > 3), ans(d, 'B', false), ans(d, 'C', i > 2))) }
    expect(needsHelp([PACK], rebuild(log))).toEqual([{ item: 'B', times: 4 }, { item: 'A', times: 3 }])
    for (const gap of [7, 14, 30]) { const d = addDays(D0, 4 + gap); log.push(answered(d, ans(d, 'A', true))) }
    expect(rebuild(log).A.box).toBeGreaterThanOrEqual(4)
    expect(needsHelp([PACK], rebuild(log)).map((h) => h.item)).toEqual(['B'])
  })
  it('counts tasks, not elements, and leaves second tries out', () => {
    const at = 1_000_000
    const a = (item: string, right: boolean, task: string, ms: number, step: Step = 'show') => ({ ...ans(D0, item, right, step), task, at: at + ms })
    const s = session(D0, {
      start: 5, activeSeconds: 95, completed: false, learned: [{ item: 'i1', day: D0, at: 1 }, { item: 'A', day: D0, at: 2 }, { item: 'B', day: D0, at: 3, box: 2 }],
      answers: [a('A', true, 'sort', 0), a('B', false, 'sort', 1), a('C', true, 'sort', 2), a('A', true, 'choose', 4000), a('B', true, 'choose', 9000), a('B', true, 'sort', 12000, 'practice')],
    })
    expect(activity([s, session(D0, { kind: 'explore', start: 9 }), session(D0, { start: 7 })], [PACK])).toMatchObject([
      { total: 0, minutes: 0, completed: true },
      { learned: ['A'], knew: ['B'], right: 2, total: 3, minutes: 2, completed: false, tried: false },
    ])
  })
})
