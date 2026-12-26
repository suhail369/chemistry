import { readFileSync } from 'node:fs'
import { randomUUID } from 'node:crypto'
import { test as base, expect, type Page } from '@playwright/test'
import pack1 from '../../src/content/periodic-table/packs/pack-1'
import pack2 from '../../src/content/periodic-table/packs/pack-2'
import pack3 from '../../src/content/periodic-table/packs/pack-3'
import pack4 from '../../src/content/periodic-table/packs/pack-4'
import pack5 from '../../src/content/periodic-table/packs/pack-5'
import pack6 from '../../src/content/periodic-table/packs/pack-6'
import atoms1 from '../../src/content/inside-the-atom/packs/pack-1'
import atoms2 from '../../src/content/inside-the-atom/packs/pack-2'
import atoms3 from '../../src/content/inside-the-atom/packs/pack-3'
import atoms4 from '../../src/content/inside-the-atom/packs/pack-4'
import type { AtomAsk, Part } from '../../src/content/types'
import { seed } from '../../scripts/seed-emulator.mjs'

const { pin } = JSON.parse(readFileSync('scripts/local-family.json', 'utf8')) as { pin: string }
const ELEMENTS = JSON.parse(readFileSync('src/content/periodic-table/elements.json', 'utf8')) as { number: number; symbol: string; name: string; row: number; col: number; neutrons?: number; shells?: number[] }[]
const PACKS = [pack1, pack2, pack3, pack4, pack5, pack6]
const LESSONS = PACKS.flatMap((p) => p.elements)
const ROOT = 'http://127.0.0.1:8181'
const DB = 'projects/demo-element-tray/databases/(default)/documents'
const owner = { Authorization: 'Bearer owner', 'Content-Type': 'application/json' }

export interface Family { id: string; login: string }

/** Each test gets its own pretend family, so tests run side by side and never touch local practice data. */
export const test = base.extend<{ family: Family }>({
  family: [async ({ context }, use) => {
    const id = `test-${randomUUID()}`
    const login = `${id}@element-tray.test`
    await seed(login, id)
    await context.addInitScript((l) => localStorage.setItem('element-tray:test-login', l), login)
    await use({ id, login })
  }, { auto: true }],
})

type Value = Record<string, unknown>
const toValue = (v: unknown): Value =>
  v === null ? { nullValue: null } : Array.isArray(v) ? { arrayValue: { values: v.map(toValue) } } : typeof v === 'string' ? { stringValue: v } : typeof v === 'boolean' ? { booleanValue: v } : typeof v === 'number' ? { integerValue: String(v) }
  : { mapValue: { fields: Object.fromEntries(Object.entries(v as object).map(([k, x]) => [k, toValue(x)])) } }
const fromValue = (v: any): any =>
  'mapValue' in v ? Object.fromEntries(Object.entries(v.mapValue.fields ?? {}).map(([k, x]) => [k, fromValue(x)]))
  : 'arrayValue' in v ? (v.arrayValue.values ?? []).map(fromValue) : 'integerValue' in v ? Number(v.integerValue) : 'nullValue' in v ? null : Object.values(v)[0]

/** Sample children only. Real names never go in this repository. */
export { expect }

export async function addChildren(family: Family, ...names: string[]) {
  const colours = ['blue', 'orange', 'green', 'pink', 'yellow', 'red'], pictures = ['rocket', 'leaf', 'compass', 'shell', 'key', 'star']
  await fetch(`${ROOT}/v1/${DB}/families/${family.id}`, { method: 'PATCH', headers: owner, body: JSON.stringify({ fields: (toValue({ schemaVersion: 1, createdAt: 1 }) as any).mapValue.fields }) })
  for (const [i, name] of names.entries()) {
    const child = { schemaVersion: 1, name, colour: colours[i], picture: pictures[i], hidden: false, createdAt: i + 1, settings: { autoRead: false, newPerDay: 3 }, tricks: {} }
    const r = await fetch(`${ROOT}/v1/${DB}/families/${family.id}/children/${name.toLowerCase()}`, { method: 'PATCH', headers: owner, body: JSON.stringify({ fields: (toValue(child) as any).mapValue.fields }) })
    if (!r.ok) throw new Error(await r.text())
  }
}

/** Writes a past in which a pack, or its first few steps, was learned some days ago and every item answered right three times since. */
async function rememberPack(family: Family, child: string, pack: typeof pack1, daysAgo: number, passed: boolean, steps = pack.teach.length) {
  const DAY = 86_400_000
  const at = Date.now() - daysAgo * DAY
  const day = (n: number) => { const d = new Date(at + n * DAY); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` }
  const items = pack.teach.slice(0, steps).flatMap((t) => [...(t.before ?? []), t.item, ...(t.after ?? [])])
  const session = (n: number, more: object) => ({
    schemaVersion: 1, id: `${pack.id}-${n}`, phase: pack.phase, kind: 'play', deviceId: 'test', localDay: day(n), start: at + n * DAY, end: at + n * DAY + 60_000,
    activeSeconds: 60, completed: true, learned: [], seen: [], answers: [], challenge: null, ...more,
  })
  const answers = (n: number, box: number) => items.map((item, i) => ({ item, task: 'choose', step: 'remember', box, right: true, chose: null, daysSinceSeen: 1, day: day(n), at: at + n * DAY + i }))
  const challenge = passed ? { pack: pack.id, right: 8, total: 8, passed: true, at: at + 11 * DAY + 999 } : null
  await Promise.all([
    session(0, { learned: items.map((item, i) => ({ item, day: day(0), at: at + i })) }),
    session(1, { answers: answers(1, 1) }), session(4, { answers: answers(4, 2) }), session(11, { answers: answers(11, 3), challenge }),
  ].map(async (s) => {
    const r = await fetch(`${ROOT}/v1/${DB}/families/${family.id}/children/${child}/sessions/${s.id}`, { method: 'PATCH', headers: owner, body: JSON.stringify({ fields: (toValue(s) as any).mapValue.fields }) })
    if (!r.ok) throw new Error(await r.text())
  }))
}
/** After setDay(page, 16): a few things to remember, some to learn, then showing. The longest row of steps. */
export const startThreeSteps = (family: Family, child: string) => rememberPack(family, child, pack1, 12, false, 3)
/** Next up: the first lesson of Pack 2. */
export const startPack2 = (family: Family, child: string) => rememberPack(family, child, pack1, 12, true)
/** Next up: the idea of a metal, then potassium and calcium. */
export const startMetals = async (family: Family, child: string) => {
  await startPack2(family, child)
  await rememberPack(family, child, pack2, 12, false, 3)
}
/** Next up: the Pack 2 challenge. */
export const finishPack2 = async (family: Family, child: string) => {
  await startPack2(family, child)
  await rememberPack(family, child, pack2, 12, false)
}

/** Next up: the first lesson of Pack 3. */
export const startPack3 = async (family: Family, child: string) => {
  await startPack2(family, child)
  await rememberPack(family, child, pack2, 12, true)
}
/** Next up: iodine, then fluorine. */
export const startIodine = async (family: Family, child: string) => {
  await startPack3(family, child)
  await rememberPack(family, child, pack3, 12, false, 3)
}
/** Next up: the Pack 3 challenge. */
export const finishPack3 = async (family: Family, child: string) => {
  await startPack3(family, child)
  await rememberPack(family, child, pack3, 12, false)
}

/** Next up: the first lesson of Pack 4. */
export const startPack4 = async (family: Family, child: string) => {
  await startPack3(family, child)
  await rememberPack(family, child, pack3, 12, true)
}
/** Next up: chromium, then nickel. */
export const startChromium = async (family: Family, child: string) => {
  await startPack4(family, child)
  await rememberPack(family, child, pack4, 12, false, 3)
}
/** Next up: the Pack 4 challenge. */
export const finishPack4 = async (family: Family, child: string) => {
  await startPack4(family, child)
  await rememberPack(family, child, pack4, 12, false)
}

/** Next up: the first lesson of Pack 5. */
export const startPack5 = async (family: Family, child: string) => {
  await startPack4(family, child)
  await rememberPack(family, child, pack4, 12, true)
}
/** Next up: platinum, then gold. */
export const startPlatinum = async (family: Family, child: string) => {
  await startPack5(family, child)
  await rememberPack(family, child, pack5, 12, false, 3)
}
/** Next up: the Pack 5 challenge. */
export const finishPack5 = async (family: Family, child: string) => {
  await startPack5(family, child)
  await rememberPack(family, child, pack5, 12, false)
}

/** Next up: the first lesson of Pack 6. */
export const startPack6 = async (family: Family, child: string) => {
  await startPack5(family, child)
  await rememberPack(family, child, pack5, 12, true)
}
/** Next up: zinc, then lead. */
export const startZinc = async (family: Family, child: string) => {
  await startPack6(family, child)
  await rememberPack(family, child, pack6, 12, false, 3)
}
/** Next up: the Pack 6 challenge, the last one. */
export const finishPack6 = async (family: Family, child: string) => {
  await startPack6(family, child)
  await rememberPack(family, child, pack6, 12, false)
}

/** Phase 1 finished and Phase 2 open. Next up: the nucleus, then protons. */
export const startAtoms = async (family: Family, child: string, newPerDay = 3) => {
  await Promise.all(PACKS.map((p) => rememberPack(family, child, p, 12, true)))
  await setChild(family, child, { settings: { autoRead: false, newPerDay, phases: ['inside-the-atom'] } })
}
/** Next up: neutrons, then what protons decide. */
export const startNeutrons = async (family: Family, child: string) => { await startAtoms(family, child); await rememberPack(family, child, atoms1, 12, false, 2) }
/** Next up: the first Phase 2 challenge. */
export const finishAtoms1 = async (family: Family, child: string) => { await startAtoms(family, child); await rememberPack(family, child, atoms1, 12, false) }
/** Next up: electrons, then plus and minus. */
export const startElectrons = async (family: Family, child: string) => { await startAtoms(family, child); await rememberPack(family, child, atoms1, 12, true) }
/** Next up: balance, then how small the middle is. */
export const startBalance = async (family: Family, child: string) => { await startElectrons(family, child); await rememberPack(family, child, atoms2, 12, false, 2) }
/** Next up: the second Phase 2 challenge. */
export const finishAtoms2 = async (family: Family, child: string) => { await startElectrons(family, child); await rememberPack(family, child, atoms2, 12, false) }
/** Next up: shells, then shell 1. */
export const startShells = async (family: Family, child: string) => { await startElectrons(family, child); await rememberPack(family, child, atoms2, 12, true) }
/** Next up: shell 2, then shells 3 and 4. */
export const startShell2 = async (family: Family, child: string) => { await startShells(family, child); await rememberPack(family, child, atoms3, 12, false, 2) }
/** Next up: the third Phase 2 challenge. */
export const finishAtoms3 = async (family: Family, child: string) => { await startShells(family, child); await rememberPack(family, child, atoms3, 12, false) }
/** Next up: rows, then the fizzers. */
export const startRows = async (family: Family, child: string) => { await startShells(family, child); await rememberPack(family, child, atoms3, 12, true) }
/** Next up: the grabbers, then the loners. */
export const startGrabbers = async (family: Family, child: string) => { await startRows(family, child); await rememberPack(family, child, atoms4, 12, false, 2) }
/** Next up: the last Phase 2 challenge. */
export const finishAtoms4 = async (family: Family, child: string) => { await startRows(family, child); await rememberPack(family, child, atoms4, 12, false) }

export async function saved(family: Family, child: string, kind: 'sessions' | 'progress'): Promise<any[]> {
  const r = await (await fetch(`${ROOT}/v1/${DB}/families/${family.id}/children/${child}/${kind}?pageSize=300`, { headers: owner })).json()
  return (r.documents ?? []).map((d: any) => fromValue({ mapValue: { fields: d.fields } }))
}

export async function childDoc(family: Family, child: string): Promise<any | null> {
  const r = await fetch(`${ROOT}/v1/${DB}/families/${family.id}/children/${child}`, { headers: owner })
  return r.ok ? fromValue({ mapValue: { fields: (await r.json()).fields } }) : null
}
/** Changes some fields of a child, as another device would. */
export async function setChild(family: Family, child: string, part: Record<string, unknown>) {
  const mask = Object.keys(part).map((k) => `updateMask.fieldPaths=${k}`).join('&')
  const r = await fetch(`${ROOT}/v1/${DB}/families/${family.id}/children/${child}?${mask}`, { method: 'PATCH', headers: owner, body: JSON.stringify({ fields: (toValue(part) as any).mapValue.fields }) })
  if (!r.ok) throw new Error(await r.text())
}
/** Writes one session from some days ago. */
export async function addSession(family: Family, child: string, id: string, daysAgo: number, more: (day: string, at: number) => object) {
  const d = new Date(Date.now() - daysAgo * 86_400_000), at = d.getTime()
  const day = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
  const session = { schemaVersion: 1, id, phase: 'periodic-table', kind: 'play', deviceId: 'test', localDay: day, start: at, end: at + 60_000, activeSeconds: 60, completed: true, learned: [], seen: [], answers: [], challenge: null, ...more(day, at) }
  const r = await fetch(`${ROOT}/v1/${DB}/families/${family.id}/children/${child}/sessions/${id}`, { method: 'PATCH', headers: owner, body: JSON.stringify({ fields: (toValue(session) as any).mapValue.fields }) })
  if (!r.ok) throw new Error(await r.text())
}
/** From the players page into the parent section, and on to one of its pages. */
export async function openParent(page: Page, tab?: 'Children' | 'Data') {
  await page.getByRole('link', { name: 'Parent' }).click()
  await enterPin(page)
  await expect(page.getByRole('heading', { name: 'Overview' })).toBeVisible()
  if (tab) await page.getByRole('link', { name: tab, exact: true }).click()
}

export async function enterPin(page: Page, digits = pin) {
  for (const digit of digits) await page.locator('.pin-keys').getByRole('button', { name: digit, exact: true }).click()
}
export async function open(page: Page) {
  await page.goto('/')
  await enterPin(page)
}
export async function play(page: Page, name: string) {
  await page.getByRole('button', { name }).click()
  await page.getByRole('link', { name: "Let's go" }).click()
}
export const next = (page: Page) => page.locator('.go').last().click()

async function addProtons(page: Page, count: number) {
  const ten = page.getByRole('button', { name: '+10 protons' })
  let left = count
  if (left > 10 && await ten.count()) { await ten.click(); left -= 10 }
  for (; left > 0; left--) await page.getByRole('button', { name: 'Add one' }).click()
}

const PARTS: Record<Part, string> = { p: 'proton', n: 'neutron', e: 'electron' }
const ASKS = [atoms1, atoms2, atoms3, atoms4].flatMap((p) => [...p.ideas.flatMap((i) => [...i.atom!.review.flat(), ...i.atom!.show]), ...p.story.tasks.flatMap((t) => ('ask' in t ? [t.ask] : []))])
const TRIES = [atoms1, atoms2, atoms3, atoms4].flatMap((p) => p.ideas.map((i) => i.atom!.lesson.try))

/** Taps plus or minus until the atom on screen is the one asked for. `off` puts one part out by one. */
async function buildAtom(page: Page, symbol: string, change: Part[], off = 0) {
  const e = ELEMENTS.find((x) => x.symbol === symbol)!
  for (const part of change) {
    const row = page.getByRole('group', { name: `${PARTS[part]}s`.replace(/^./, (c) => c.toUpperCase()) })
    const goal = (part === 'n' ? e.neutrons! : e.number) + (part === change[0] ? off : 0)
    for (let guard = 0; guard < 40; guard++) {
      const now = Number(await row.locator('.part-count').innerText())
      if (now === goal) break
      await row.getByRole('button', { name: now < goal ? `Add one ${PARTS[part]}` : `Take away one ${PARTS[part]}` }).click()
    }
  }
}

const inShells = (page: Page) => page.locator('.shell').evaluateAll((all) => all.map((b) => Number(b.getAttribute('aria-label')!.match(/, (\d+)/)![1])).reverse())

/** Puts every waiting electron in the nearest shell with room. */
export async function fillShells(page: Page) {
  for (let guard = 0; guard < 21 && await page.locator('.electron.draggable').count(); guard++) {
    const now = await inShells(page)
    await page.locator(`[data-drop="${[2, 8, 8, 2].findIndex((most, i) => now[i] < most) + 1}"]`).dispatchEvent('click')
    await expect.poll(async () => (await inShells(page)).reduce((a, b) => a + b)).toBe(now.reduce((a, b) => a + b) + 1)
  }
}

/** Goes through one lesson the way a child would: read, tap, build, place. */
export async function lesson(page: Page, look?: (name: string) => Promise<void>) {
  const pad = page.locator('.paper-lesson .proton-pad')
  for (let guard = 0; guard < 30; guard++) {
    await page.locator('.paper').waitFor()
    if (await page.locator('.task:not(.task-place), .paper-end').count()) return
    const place = page.locator('.task-place')
    if (await place.count()) {
      if (!(await page.locator('.home-cell.is-only').count())) return
      await look?.('home')
      await page.locator('.draggable').click()
      await page.locator('.home-cell').click()
      await look?.('landed')
      await next(page)
      return
    }
    if (await pad.count()) {
      const goal = (await page.locator('.say-text').innerText()).toLowerCase()
      const e = ELEMENTS.find((x) => goal.includes(`make ${x.name.toLowerCase()}.`))
      if (e && !(await page.locator('.words .go').count())) {
        await addProtons(page, e.number)
      }
    }
    const said = await page.locator('.say-text').first().innerText()
    const attempt = TRIES.find((t) => said.includes(t.ask))
    if (attempt?.kind === 'build') {
      await look?.('lesson')
      await buildAtom(page, attempt.atom, attempt.change)
    } else if (attempt?.kind === 'fill') {
      await look?.('lesson')
      await fillShells(page)
    } else if (attempt) {
      await look?.('lesson')
      await page.locator('.card-option', { hasText: attempt.choices[1].label }).click()
      await expect(page.locator('.say-text').first()).toContainText(attempt.wrong.text)
      await page.locator('.card-option', { hasText: attempt.choices[0].label }).click()
    }
    await look?.('lesson')
    await next(page)
  }
  throw new Error('The lesson did not end')
}

const named = (text: string) => LESSONS.map((c) => ELEMENTS.find((e) => e.symbol === c.symbol)!).find((e) => new RegExp(`\\b${e.name}\\b`, 'i').test(text))

/** Answers the task on screen from the pack's own facts. `right: false` picks a wrong answer. */
export async function answer(page: Page, right = true) {
  const task = page.locator('.task')
  const kind = (await task.getAttribute('class'))!.replace('task task-', '')
  const prompt = await page.locator('.task > .say .say-text').innerText()
  const cards = page.locator('.card-option')
  const pick = async (label: string) => {
    const all = await cards.evaluateAll((els) => els.map((e) => ((e.querySelector('.card-label') ?? e.querySelector('.tile-symbol')) as HTMLElement).innerText.trim()))
    const i = all.indexOf(label)
    if (i < 0) throw new Error(`${kind}: no card "${label}" in ${all.join(' | ')} for "${prompt}"`)
    await cards.nth(right ? i : (i + 1) % all.length).click()
  }
  const asks = (type: AtomAsk['type']) => ASKS.filter((a) => a.type === type)
  const big = () => page.locator('.bench .tile-symbol').first().innerText()

  if (kind === 'choose') {
    const q = PACKS.flatMap((p) => p.ideas).flatMap((i) => i.questions).find((x) => prompt.includes(x.prompt))
    const ask = asks('choose').find((a) => 'prompt' in a && prompt.trim() === a.prompt)
    if (ask?.type === 'choose') await pick(ask.choices[0].label)
    else if (q) await pick(q.options.find((o) => o.id === q.answer)!.label)
    else if (named(prompt)) await pick(named(prompt)!.symbol)
    else {
      const symbol = await page.locator('.shown .tile-symbol').innerText()
      await pick(ELEMENTS.find((e) => e.symbol === symbol)!.name.toLowerCase().replace(/^./, (c) => c.toUpperCase())).catch(() => pick(ELEMENTS.find((e) => e.symbol === symbol)!.name.toLowerCase()))
    }
  } else if (kind === 'listen') {
    const show = page.getByRole('button', { name: 'Show the word' })
    if (await show.count()) await show.click()
    const heard = await page.locator('.heard').innerText()
    const ask = asks('listen').find((a) => a.type === 'listen' && a.say === heard)
    if (ask?.type === 'listen') {
      const i = (await cards.allInnerTexts()).findIndex((t) => t.trim() === ask.choices[0].label)
      await cards.nth(right ? i : (i + 1) % (await cards.count())).click()
    } else await pick(named(heard)!.symbol)
  } else if (kind === 'match') {
    const symbol = await big()
    const labels = LESSONS.find((e) => e.symbol === symbol)!.pictures.map((p) => p.label)
    const all = await cards.locator('.card-label').allInnerTexts()
    await page.locator('.draggable').click()
    await pick(all.find((l) => labels.includes(l))!)
  } else if (kind === 'fix') {
    const p = PACKS.flatMap((x) => x.problems).find((x) => prompt.includes(x.prompt[0]))!
    const name = ELEMENTS.find((e) => `pt.${e.symbol}` === p.item)!.name
    const label = (await cards.locator('.card-label').allInnerTexts()).find((l) => l.toLowerCase() === name.toLowerCase())!
    await pick(label)
  } else if (kind === 'spell') {
    const letters = [...named(prompt)!.symbol]
    const tiles = page.locator('.letter')
    const all = await tiles.allInnerTexts()
    const chosen = right ? letters : letters.map((_, i) => all.filter((l) => !letters.includes(l))[i])
    for (const l of chosen) await tiles.nth(all.indexOf(l)).click()
    await page.getByRole('button', { name: 'Check' }).click()
  } else if (kind === 'build') {
    const n = named(prompt)!.number + (right ? 0 : 1)
    await addProtons(page, n)
    await page.getByRole('button', { name: 'Check' }).click()
  } else if (kind === 'place') {
    const e = ELEMENTS.find((x) => x.symbol === named(prompt)!.symbol)!
    await page.locator('.draggable').click()
    const home = page.getByRole('button', { name: `row ${e.row}, column ${e.col}`, exact: false }).and(page.locator(`[data-drop="${e.row},${e.col}"]`))
    if (right) await home.click()
    else await page.locator(`.home-cell:not([data-drop="${e.row},${e.col}"])`).first().click()
  } else if (kind === 'sort') {
    const ask = asks('sort').find((a) => a.type === 'sort' && prompt.trim() === a.prompt)
    if (ask?.type === 'sort') {
      while (await page.locator('.draggable').count()) {
        const tile = page.locator('.draggable').first()
        const { tray } = ask.tiles[ask.tiles.map((t) => t.label).indexOf((await tile.locator('.part-tile-name').innerText()).trim())]
        await tile.click()
        await page.locator('.tray').nth(right ? tray : 1 - tray).click()
      }
      await expect(page.locator('.feedback .go')).toBeVisible()
      return kind
    }
    const { members } = PACKS.flatMap((p) => p.sorts).find((s) => prompt.includes(s.prompt))!
    while (await page.locator('.draggable').count()) {
      const tile = page.locator('.draggable').first()
      const yes = members.includes(`pt.${await tile.locator('.tile-symbol').innerText()}`)
      await tile.click()
      await page.locator('.tray').nth(yes === right ? 0 : 1).click()
    }
  } else if (kind === 'join') {
    const { parts } = PACKS.flatMap((p) => p.joins ?? []).find((j) => prompt.includes(j.prompt[0]))!
    const symbols = await page.locator('.join-tiles .tile-symbol').allInnerTexts()
    const good = parts.map((p) => p.slice(3)), bad = symbols.find((s) => !good.includes(s.trim()))!.trim()
    for (const symbol of right ? good : [good[0], bad]) {
      await page.locator('.join-tiles .draggable').filter({ has: page.locator('.tile-symbol', { hasText: new RegExp(`^${symbol}\\s*$`) }) }).click()
      await page.locator('.bowl').click()
    }
  } else if (kind === 'order') {
    const ask = asks('order').find((a) => a.type === 'order' && prompt.includes(a.prompt))!
    if (ask.type === 'order') await buildAtom(page, ask.atom, ask.anyNeutrons ? ['p'] : ask.change, right ? 0 : 1)
    await page.getByRole('button', { name: 'Check' }).click()
  } else if (kind === 'mistake') {
    const number = Number.parseInt(await page.locator('.order-card .tile-number').innerText())
    const e = ELEMENTS.find((x) => x.number === number)!
    const all = await cards.locator('.card-label').allInnerTexts()
    const wrong = all.findIndex((l) => Number.parseInt(l) !== (l.includes('neutron') ? e.neutrons : e.number))
    await cards.nth(right ? wrong : (wrong + 1) % all.length).click()
  } else if (kind === 'fill') {
    if (!right) {
      // Shell 1 is wrong when it is full, and shell 4 whenever it is not next.
      const now = await inShells(page)
      await page.locator(`[data-drop="${now[0] === 2 ? 1 : 4}"]`).dispatchEvent('click')
      await expect(page.locator('.shell-note .say-text')).toHaveText(now[0] === 2 ? 'Shell 1 is full.' : 'Shell 1 still has room.')
    }
    await fillShells(page)
  } else if (kind === 'misfit') {
    const number = Number.parseInt(await page.locator('.order-card .tile-number').innerText())
    const shells = ELEMENTS.find((x) => x.number === number)!.shells!
    const all = await cards.locator('.card-label').allInnerTexts()
    const wrong = all.findIndex((l, i) => Number(l.match(/has (\d+)/)![1]) !== shells[i])
    await cards.nth(right ? wrong : (wrong + 1) % all.length).click()
  } else throw new Error(`Unknown task ${kind}`)
  await expect(page.locator('.feedback .go')).toBeVisible()
  return kind
}

/** Plays from wherever the session is to its end. */
export async function finish(page: Page, options: { wrong?: (n: number, kind: string) => boolean; look?: (name: string) => Promise<void> } = {}) {
  const kinds: string[] = []
  for (let guard = 0; guard < 80; guard++) {
    await page.locator('.paper').first().waitFor()
    if (await page.locator('.paper-end').count()) return kinds
    if (await page.locator('.paper-story').count()) { await options.look?.('story'); await next(page); continue }
    if (await page.locator('.feedback').count()) {
      const kind = (await page.locator('.task').getAttribute('class'))!.replace('task task-', '')
      await options.look?.(`${kind}-ask`)
      await answer(page, !options.wrong?.(kinds.length, kind))
      kinds.push(kind)
      await options.look?.(`${kind}-done`)
      await page.locator('.feedback .go').click()
      continue
    }
    await lesson(page, options.look)
  }
  throw new Error('The session did not end')
}
export const setDay = (page: Page, days: number) => page.evaluate((d) => localStorage.setItem('element-tray:test-days', String(d)), days)
