import { readFileSync } from 'node:fs'
import { randomUUID } from 'node:crypto'
import { test as base, expect, type Page } from '@playwright/test'
import pack from '../../src/content/periodic-table/packs/pack-1'
import { seed } from '../../scripts/seed-emulator.mjs'

const { pin } = JSON.parse(readFileSync('scripts/local-family.json', 'utf8')) as { pin: string }
const ELEMENTS = JSON.parse(readFileSync('src/content/periodic-table/elements.json', 'utf8')) as { number: number; symbol: string; name: string; row: number; col: number }[]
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
  typeof v === 'string' ? { stringValue: v } : typeof v === 'boolean' ? { booleanValue: v } : typeof v === 'number' ? { integerValue: String(v) }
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

export async function saved(family: Family, child: string, kind: 'sessions' | 'progress'): Promise<any[]> {
  const r = await (await fetch(`${ROOT}/v1/${DB}/families/${family.id}/children/${child}/${kind}`, { headers: owner })).json()
  return (r.documents ?? []).map((d: any) => fromValue({ mapValue: { fields: d.fields } }))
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
        for (let i = 0; i < e.number; i++) await page.getByRole('button', { name: 'Add one' }).click()
      }
    }
    await look?.('lesson')
    await next(page)
  }
  throw new Error('The lesson did not end')
}

const named = (text: string) => pack.elements.map((c) => ELEMENTS.find((e) => e.symbol === c.symbol)!).find((e) => new RegExp(`\\b${e.name}\\b`, 'i').test(text))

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
  const big = () => page.locator('.bench .tile-symbol').first().innerText()

  if (kind === 'choose') {
    const q = pack.ideas.flatMap((i) => i.questions).find((x) => prompt.includes(x.prompt))
    if (q) await pick(q.options.find((o) => o.id === q.answer)!.label)
    else if (named(prompt)) await pick(named(prompt)!.symbol)
    else {
      const symbol = await page.locator('.shown .tile-symbol').innerText()
      await pick(ELEMENTS.find((e) => e.symbol === symbol)!.name.toLowerCase().replace(/^./, (c) => c.toUpperCase())).catch(() => pick(ELEMENTS.find((e) => e.symbol === symbol)!.name.toLowerCase()))
    }
  } else if (kind === 'listen') {
    const show = page.getByRole('button', { name: 'Show the word' })
    if (await show.count()) await show.click()
    await pick(named(await page.locator('.heard').innerText())!.symbol)
  } else if (kind === 'match') {
    const symbol = await big()
    const labels = pack.elements.find((e) => e.symbol === symbol)!.pictures.map((p) => p.label)
    const all = await cards.locator('.card-label').allInnerTexts()
    await page.locator('.draggable').click()
    await pick(all.find((l) => labels.includes(l))!)
  } else if (kind === 'fix') {
    const p = pack.problems.find((x) => prompt.includes(x.prompt[0]))!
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
    for (let i = 0; i < n; i++) await page.getByRole('button', { name: 'Add one' }).click()
    await page.getByRole('button', { name: 'Check' }).click()
  } else if (kind === 'place') {
    const e = ELEMENTS.find((x) => x.symbol === named(prompt)!.symbol)!
    await page.locator('.draggable').click()
    const home = page.getByRole('button', { name: `row ${e.row}, column ${e.col}`, exact: false }).and(page.locator(`[data-drop="${e.row},${e.col}"]`))
    if (right) await home.click()
    else await page.locator(`.home-cell:not([data-drop="${e.row},${e.col}"])`).first().click()
  } else if (kind === 'sort') {
    while (await page.locator('.draggable').count()) {
      const tile = page.locator('.draggable').first()
      const loner = ['He', 'Ne'].includes(await tile.locator('.tile-symbol').innerText())
      await tile.click()
      await page.locator('.tray').nth(loner === right ? 0 : 1).click()
    }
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
