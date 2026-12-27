import { beforeEach, describe, expect, it } from 'vitest'
import { PACKS, packsFor } from '../content'
import type { Child } from '../data/records'
import { localDay } from '../engine/calendar'
import { endingFor, openPack, planSession } from '../engine/planner'
import { passedPacks, rebuild } from '../engine/schedule'
import type { Session } from '../engine/types'
import { sampleFamily } from './sample'

const box = new Map<string, string>()
let full = false
globalThis.localStorage = {
  getItem: (k: string) => box.get(k) ?? null,
  setItem: (k: string, v: string) => { if (full) throw new Error('QuotaExceededError'); box.set(k, v) },
  removeItem: (k: string) => { box.delete(k) },
} as unknown as Storage

const { openStore, forgetDemo } = await import('./store')
const tick = () => new Promise((r) => setTimeout(r, 0))

async function watch() {
  const store = openStore('demo')
  const seen: { children: Child[]; asha: Session[] } = { children: [], asha: [] }
  store.watchChildren((c) => { seen.children = c })
  store.watchSessions({ id: 'asha', resetAt: 0 }, (s) => { seen.asha = s })
  await tick()
  return { store, seen }
}

beforeEach(() => { full = false; box.clear(); forgetDemo() })

describe('the sample family', () => {
  const at = new Date(2026, 11, 27, 9)
  const plan = (id: string) => {
    const { children, sessions } = sampleFamily(at)
    const child = children.find((c) => c.id === id)!, packs = packsFor(child.settings.phases)
    const progress = rebuild(sessions[id]), passed = passedPacks(sessions[id]), today = localDay(at)
    const next = planSession({ today, progress, sessions: sessions[id], packs, passed, ...child.settings })
    return { next, ending: endingFor(next, openPack(packs, passed), progress, today), pack: openPack(packs, passed)!.id }
  }
  it('has one child about to start the first lesson', () => {
    const { next, pack } = plan('ravi')
    expect([pack, next.remember]).toEqual([PACKS[0].id, []])
    expect(next.learn).toContain('pt.H')
  })
  it('has one child with the fifth Pack Challenge waiting', () => {
    const { next, ending, pack } = plan('asha')
    expect([next.remember, next.learn, ending, pack]).toEqual([[], [], 'challenge', 'pt.pack-5'])
  })
})

describe('keeping progress in the browser', () => {
  it('keeps a saved session after the page is opened again', async () => {
    const { store, seen } = await watch()
    const before = seen.asha.length
    store.saveSession('asha', { ...seen.asha[0], id: 'new' }, [])
    await tick()
    expect(seen.asha).toHaveLength(before + 1)
    forgetDemo(false)
    expect((await watch()).seen.asha).toHaveLength(before + 1)
  })
  it('saves the same session once, however many answers it gets', async () => {
    const { store, seen } = await watch()
    const before = seen.asha.length, s = { ...seen.asha[0], id: 'new' }
    store.saveSession('asha', s, []); store.saveSession('asha', { ...s, completed: true }, [])
    await tick()
    expect(seen.asha).toHaveLength(before + 1)
  })
  it('resets, brings back from a copy, and deletes', async () => {
    const { store, seen } = await watch()
    const asha = seen.children.find((c) => c.id === 'asha')!, count = seen.asha.length
    const copy = await store.downloadChild(asha)
    await store.resetChild(asha); await tick()
    expect((await store.downloadChild(seen.children.find((c) => c.id === 'asha')!)).sessions).toHaveLength(0)
    await store.restoreChild(copy); await tick()
    expect((await store.downloadChild(seen.children.find((c) => c.id === 'asha')!)).sessions).toHaveLength(count)
    await store.deleteChild(asha); await tick()
    expect(seen.children.map((c) => c.id)).toEqual(['ravi'])
  })
  it('still works when the browser will not save', async () => {
    full = true
    const { store, seen } = await watch()
    store.saveChild({ ...seen.children[0], name: 'Mina' })
    await tick()
    expect(seen.children[0].name).toBe('Mina')
  })
  it('starts again from the sample when the saved copy is damaged', async () => {
    box.set('element-tray-demo', '{oops')
    expect((await watch()).seen.children).toHaveLength(2)
  })
})
