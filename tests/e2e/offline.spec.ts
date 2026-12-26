import type { Page } from '@playwright/test'
import { addChildren, answer, enterPin, expect, finish, finishPack2, lesson, next, play, saved, startPack5, test } from './helpers'

const SITE = 'http://localhost:5181'
/** Opens the finished site once with internet, as a family would, and waits until it is stored on the device. */
async function openOnce(page: Page) {
  await page.goto(SITE)
  await enterPin(page)
  await page.locator('.player').first().waitFor()
  await page.evaluate(() => navigator.serviceWorker.ready)
}
const settle = (page: Page) => page.waitForTimeout(250) // The browser needs about a tenth of a second to write to disk.
const allSaved = async (page: Page) => {
  await page.goto(`${SITE}/parent`)
  await enterPin(page)
  await expect(page.getByText('All saved')).toBeVisible({ timeout: 30_000 })
}

test('every page opens without internet, with nothing missing', async ({ page, context, family }) => {
  await addChildren(family, 'Asha', 'Ravi')
  await startPack5(family, 'asha')
  await openOnce(page)
  // Each child is seen once with internet, so their progress is on the device.
  for (const name of ['Asha', 'Ravi']) { await page.getByRole('button', { name }).click(); await page.locator('.drawer').first().waitFor(); await page.goto(SITE) }
  await context.setOffline(true)
  const missing: string[] = []
  page.on('requestfailed', (r) => { if (r.url().startsWith(SITE)) missing.push(r.url()) })
  page.on('pageerror', (e) => missing.push(e.message))
  await page.reload()
  await page.getByRole('button', { name: 'Asha' }).click()
  await page.getByRole('link', { name: 'Explore the table' }).click()
  for (const view of ['Metal or not', 'Solid, liquid or gas', 'Families']) await page.getByRole('button', { name: view }).click()
  await page.goto(`${SITE}/periodic-table/Fe`)
  await expect(page.locator('dialog')).toBeVisible()
  expect(await page.evaluate(async () => { await document.fonts.ready; return [...document.fonts].filter((f) => f.status === 'error').length })).toBe(0)
  await page.goto(`${SITE}/session`)
  await expect(page.locator('.paper')).toBeVisible()
  await page.goto(`${SITE}/parent`)
  await enterPin(page)
  await page.getByRole('link', { name: 'See details for Asha' }).click()
  await expect(page.getByText('5 of 5 met').or(page.getByText('Done')).first()).toBeVisible()
  await page.getByRole('link', { name: 'Children', exact: true }).click()
  await expect(page.getByText('Pack 5: Treasure')).toBeVisible()
  await page.getByRole('link', { name: 'Data', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Copies and starting again' })).toBeVisible()
  expect(missing).toEqual([])
})

test('two children play without internet, one stops halfway, and nothing is lost or counted twice', async ({ page, context, family }) => {
  await addChildren(family, 'Asha', 'Ravi')
  await finishPack2(family, 'asha')
  await openOnce(page)
  for (const name of ['Asha', 'Ravi']) { await page.getByRole('button', { name }).click(); await page.locator('.drawer').first().waitFor(); await page.goto(SITE) }
  const before = (await saved(family, 'asha', 'sessions')).length
  await context.setOffline(true)

  await page.reload()
  await play(page, 'Asha')
  const tasks = await finish(page) // A Pack Challenge.
  await settle(page)
  await page.reload()
  await page.goto(SITE)
  await play(page, 'Ravi')
  await next(page); await next(page)
  await lesson(page)
  await settle(page)
  await page.reload() // Closed in the middle.
  await expect(page.locator('.paper')).toBeVisible()
  expect(await saved(family, 'asha', 'sessions')).toHaveLength(before)
  expect(await saved(family, 'ravi', 'sessions')).toHaveLength(0)

  await context.setOffline(false)
  await allSaved(page)
  const asha = (await saved(family, 'asha', 'sessions')).filter((s) => s.deviceId !== 'test')
  expect(asha).toHaveLength(1)
  expect(asha[0].challenge).toMatchObject({ pack: 'pt.pack-2', passed: true, total: 8 })
  expect(new Set(asha[0].answers.map((a: any) => a.at)).size).toBe(asha[0].answers.length)
  expect(asha[0].answers.length).toBeGreaterThanOrEqual(tasks.length)
  const ravi = await saved(family, 'ravi', 'sessions')
  expect(ravi).toHaveLength(1)
  expect(ravi[0]).toMatchObject({ completed: false, learned: [{ item: 'pt.idea.atoms' }, { item: 'pt.H' }] })
  expect((await saved(family, 'ravi', 'progress')).map((p) => p.item).sort()).toEqual(['pt.H', 'pt.idea.atoms'])
})

test('two devices without internet on the same day are both counted once', async ({ page, context, browser, family }) => {
  await addChildren(family, 'Asha')
  await finishPack2(family, 'asha')
  const other = await browser.newContext({ viewport: { width: 1024, height: 700 } })
  await other.addInitScript((l) => localStorage.setItem('element-tray:test-login', l), family.login)
  const second = await other.newPage()
  await Promise.all([page, second].map(async (p) => { await openOnce(p); await play(p, 'Asha'); await p.locator('.paper').waitFor() }))
  await Promise.all([context.setOffline(true), other.setOffline(true)])
  for (const p of [page, second]) {
    if (await p.locator('.paper-story').count()) await next(p)
    await answer(p)
    await settle(p)
  }
  await Promise.all([context.setOffline(false), other.setOffline(false)])
  await allSaved(page)
  await allSaved(second)
  const mine = (await saved(family, 'asha', 'sessions')).filter((s) => s.deviceId !== 'test')
  expect(mine).toHaveLength(2)
  expect(new Set(mine.map((s) => s.deviceId)).size).toBe(2)
  await other.close()
})

test('a new device without internet says what is needed', async ({ page, context }) => {
  await page.goto(SITE)
  await page.evaluate(() => navigator.serviceWorker.ready)
  await context.setOffline(true)
  await page.reload()
  await enterPin(page)
  await expect(page.getByText('No internet. The first time on a device needs it.')).toBeVisible()
})
