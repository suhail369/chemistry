import type { Page } from '@playwright/test'
import { addChildren, expect, finish, finishPack4, finishPack5, open, play, startMetals, test } from './helpers'

interface Heard { voice: boolean; pitch: number; from: number; to: number }

/** Writes down every note and every spoken sentence, with times on one clock. */
test.beforeEach(({ page }) => page.addInitScript(() => {
  const heard: Heard[] = ((window as any).heard = [])
  const { start, stop } = OscillatorNode.prototype
  const clock = (n: OscillatorNode, at = 0) => performance.now() + (at - n.context.currentTime) * 1000
  OscillatorNode.prototype.start = function (at) { heard.push({ voice: false, pitch: Math.round(this.frequency.value), from: clock(this, at), to: 0 }); (this as any).note = heard.at(-1); start.call(this, at) }
  OscillatorNode.prototype.stop = function (at) { (this as any).note.to = clock(this, at); stop.call(this, at) }
  const speak = SpeechSynthesis.prototype.speak
  SpeechSynthesis.prototype.speak = function (u) { heard.push({ voice: true, pitch: 0, from: performance.now(), to: 0 }); speak.call(this, u) }
}))
const heard = (page: Page): Promise<Heard[]> => page.evaluate(() => (window as any).heard.splice(0))
const pitches = async (page: Page) => (await heard(page)).map((h) => h.pitch)

async function openTable(page: Page, name: string) {
  await page.getByRole('button', { name }).click()
  await page.getByRole('link', { name: 'Explore the table' }).click()
  await expect(page.locator('[data-symbol="He"]')).toBeVisible()
}
async function over(page: Page, symbol: string) {
  await page.mouse.move(2, 690)
  await page.waitForTimeout(60)
  await heard(page)
  await page.locator(`[data-symbol="${symbol}"]`).hover()
  await page.waitForTimeout(60)
  return pitches(page)
}

test('each family of tiles has its own soft note, and one tap turns sounds off for that child only', async ({ page, family }) => {
  await addChildren(family, 'Asha', 'Ravi')
  await open(page)
  await openTable(page, 'Asha')
  const sodium = await over(page, 'Na')
  expect(sodium.length).toBeGreaterThan(0)
  expect(await over(page, 'K')).toEqual(sodium)
  expect(await over(page, 'Cl')).not.toEqual(sodium)
  await page.locator('[data-symbol="H"]').focus()
  await heard(page)
  await page.keyboard.press('ArrowRight')
  await expect.poll(() => pitches(page)).not.toEqual([])

  await page.getByRole('button', { name: 'Sounds: on' }).click()
  await expect(page.getByRole('button', { name: 'Sounds: off' })).toBeVisible()
  expect(await over(page, 'Na')).toEqual([])
  await expect.poll(async () => {
    const r = await fetch(`http://127.0.0.1:8181/v1/projects/demo-element-tray/databases/(default)/documents/families/${family.id}/children/asha`, { headers: { Authorization: 'Bearer owner' } })
    return (await r.json()).fields.settings.mapValue.fields.sounds?.booleanValue
  }).toBe(false)
  await page.reload()
  await expect(page.getByRole('button', { name: 'Sounds: off' })).toBeVisible()
  await page.getByRole('button', { name: 'Not you?' }).click()
  await openTable(page, 'Ravi')
  await expect(page.getByRole('button', { name: 'Sounds: on' })).toBeVisible()
  expect(await over(page, 'Na')).toEqual(sodium)
})

test('a wrong answer is silent, a right one rings, and a new pack opens with its own sound', async ({ page, family }) => {
  await addChildren(family, 'Asha')
  await finishPack4(family, 'asha')
  await open(page)
  await play(page, 'Asha')
  const rang: boolean[] = []
  let first: number[] = []
  await finish(page, { wrong: (n) => n === 0, look: async (where) => {
    if (!where.endsWith('-done')) return void (await heard(page))
    const notes = await pitches(page)
    if (!rang.length) first = notes
    rang.push(notes.includes(1175))
  } })
  expect(first).toEqual([])
  expect(rang.slice(1).every(Boolean)).toBe(true)
  await expect(page.getByText('A new pack is ready.')).toBeVisible()
  expect(await pitches(page)).toEqual(expect.arrayContaining([523, 659, 784, 1047]))
})

test('sounds and the reading voice never overlap', async ({ page, family }) => {
  await addChildren(family, 'Asha')
  await finishPack5(family, 'asha')
  await open(page)
  await play(page, 'Asha')
  await page.getByRole('button', { name: 'Read to me: off' }).click()
  await finish(page, { look: async (where) => { if (where.endsWith('-done')) await page.waitForTimeout(700) } })
  await page.waitForTimeout(1000)
  const all = await heard(page)
  const voices = all.filter((h) => h.voice), notes = all.filter((h) => !h.voice)
  expect(voices.length).toBeGreaterThan(8)
  expect(notes.length).toBeGreaterThan(8)
  for (const v of voices) expect(notes.filter((n) => n.from < v.from && n.to > v.from + 15)).toEqual([])
  // The voice still speaks, soon after every right answer.
  const chimes = notes.filter((n) => n.pitch === 1175)
  expect(chimes.length).toBe(8)
  for (const c of chimes) expect(voices.some((v) => v.from >= c.to - 15 && v.from < c.to + 500)).toBe(true)
})

test('learning clicks protons into place', async ({ page, family }) => {
  await addChildren(family, 'Asha')
  await startMetals(family, 'asha')
  await open(page)
  await play(page, 'Asha')
  await finish(page)
  const notes = await pitches(page)
  expect(notes).toEqual(expect.arrayContaining([294, 1175, 659]))
})

test('the sounds the browser really makes are soft and short', async ({ page }) => {
  await open(page)
  const made = await page.evaluate(async () => {
    const at = '/src/ui/sounds.ts'
    const { ring, SOUNDS, noteAt } = await import(at)
    const all: Record<string, unknown> = { ...SOUNDS, tile: [noteAt(0)], top: [noteAt(9)] }
    return Promise.all(Object.entries(all).map(async ([name, notes]) => {
      const ctx = new OfflineAudioContext(1, 48_000 * 1.2, 48_000)
      ring(ctx, notes)
      const data = (await ctx.startRendering()).getChannelData(0)
      return { name, peak: data.reduce((m: number, v: number) => Math.max(m, Math.abs(v)), 0), ms: data.findLastIndex((v: number) => Math.abs(v) > 0.0005) / 48 }
    }))
  })
  for (const { peak, ms } of made) {
    expect(peak).toBeGreaterThan(0.015)
    expect(peak).toBeLessThan(0.3)
    expect(ms).toBeLessThan(1000)
  }
  console.log(made.map((m) => `${m.name} ${m.peak.toFixed(3)} ${m.ms.toFixed(0)}ms`).join(' | '))
})

test.describe('on a touch screen', () => {
  test.use({ hasTouch: true })
  test('tapping a tile plays its note', async ({ page, family }) => {
    await addChildren(family, 'Asha')
    await open(page)
    await openTable(page, 'Asha')
    await heard(page)
    await page.locator('[data-symbol="Na"]').tap()
    await expect(page.locator('dialog.card')).toBeVisible()
    expect((await pitches(page)).length).toBeGreaterThan(0)
  })
})

test('the slider rings a higher note at each hotter place, and tiles sound like what they are', async ({ page, family }) => {
  await addChildren(family, 'Asha')
  await open(page)
  await openTable(page, 'Asha')
  await page.getByRole('button', { name: 'Metal or not' }).click()
  const gold = await over(page, 'Au')
  expect(gold.length).toBeGreaterThan(0)
  expect(await over(page, 'Fe')).toEqual(gold)
  expect(await over(page, 'O')).not.toEqual(gold)
  await page.getByRole('button', { name: 'Solid, liquid or gas' }).click()
  await page.getByRole('slider').focus()
  await page.waitForTimeout(150)
  const step = async (key: string, times: number) => {
    await heard(page)
    for (let i = 0; i < times; i++) await page.keyboard.press(key)
    await page.waitForTimeout(60)
    return Math.min(...await pitches(page)) // The lowest is the note itself. The other is its ring.
  }
  expect(await step('ArrowRight', 19)).toBe(Infinity) // Silent between places.
  const oven = await step('ArrowRight', 1)
  const lava = await step('ArrowRight', 20)
  expect(lava).toBeGreaterThan(oven)
  expect(await step('ArrowLeft', 20)).toBe(oven)
})
