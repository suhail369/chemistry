import type { Page } from '@playwright/test'
import { addChildren, expect, open, test } from './helpers'

const tile = (page: Page, symbol: string) => page.locator(`[data-symbol="${symbol}"]`)
const sentence = (page: Page) => page.locator('.view-bar .say-text')
const slider = (page: Page) => page.getByRole('slider', { name: 'Make it colder or hotter.' })
const looks = (page: Page, look: string) => page.locator(`.tile-cell.look-${look}`)

async function openTable(page: Page, view?: string) {
  await open(page)
  await page.getByRole('button', { name: 'Asha' }).click()
  await page.getByRole('link', { name: 'Explore the table' }).click()
  if (view) await page.getByRole('button', { name: view }).click()
}

test('metal or not: every tile says which it is, and the key picks out one kind', async ({ page, family }) => {
  await addChildren(family, 'Asha')
  await openTable(page)
  await expect(sentence(page)).toHaveText('The same colour means the same family.')
  await page.getByRole('button', { name: 'Metal or not' }).click()
  await expect(sentence(page)).toHaveText('Most elements are metals.')
  for (const [look, count] of [['metal', 73], ['between', 7], ['nonmetal', 17], ['unknown', 21]] as const) await expect(looks(page, look)).toHaveCount(count)
  await expect(page.getByRole('link', { name: 'Gold Metal.' })).toHaveCount(1)
  await expect(page.getByRole('link', { name: 'Silicon Almost a metal.' })).toHaveCount(1)
  await expect(page.getByRole('link', { name: 'Hydrogen Not a metal.' })).toHaveCount(1)
  await page.getByRole('button', { name: 'Almost a metal' }).click()
  await expect(page.locator('.tile-cell:not(.is-hidden) .tile-symbol')).toHaveText(['B', 'Si', 'Ge', 'As', 'Sb', 'Te', 'Po'])
  // Changing view starts afresh.
  await page.getByRole('button', { name: 'Families' }).click()
  await expect(page.locator('.tile-cell.is-hidden')).toHaveCount(0)
  await expect(page.locator('.look-metal')).toHaveCount(0)
})

test('the hot and cold slider melts, boils and freezes the right tiles, and is honest about the odd ones', async ({ page, family }) => {
  await addChildren(family, 'Asha')
  await openTable(page, 'Solid, liquid or gas')
  await expect(slider(page)).toHaveAttribute('aria-valuetext', '25 degrees, Room')
  await expect(sentence(page)).toHaveText('In a normal room, most elements are solid.')
  await expect(looks(page, 'liquid').locator('.tile-symbol')).toHaveText(['Br', 'Hg'])
  await expect(page.locator('.legend')).toHaveText(/Solid 84\s*Liquid 2\s*Gas 11\s*Nobody knows yet 21/)
  await expect(page.locator('.has-changed')).toHaveCount(0) // Nothing moves until something changes.

  await page.getByRole('button', { name: 'Coldest' }).click()
  await expect(slider(page)).toHaveAttribute('aria-valuetext', 'minus 273 degrees, Coldest')
  await expect(sentence(page)).toHaveText('Helium will not freeze, even here.')
  await expect(looks(page, 'liquid').locator('.tile-symbol')).toHaveText(['He'])
  await expect(tile(page, 'He')).toHaveClass(/is-found/)

  await page.getByRole('button', { name: 'Lava' }).click()
  await expect(sentence(page)).toHaveText('Even gold has melted.')
  await expect(page.getByRole('link', { name: 'Gold Liquid.' })).toHaveCount(1)
  await expect(page.getByRole('link', { name: 'Arsenic Gas.' })).toHaveCount(1)
  await expect(page.getByRole('link', { name: 'Californium Nobody knows yet.' })).toHaveCount(1)

  // By keyboard, one small step at a time. Carbon is never liquid on the way.
  await slider(page).focus()
  const carbon = new Set<string>()
  for (let i = 0; i < 20; i++) {
    await page.keyboard.press('ArrowRight')
    carbon.add((await tile(page, 'C').getAttribute('class'))!.match(/look-(\w+)/)![1])
  }
  expect([...carbon]).toEqual(['solid', 'gas'])
  await expect(slider(page)).toHaveAttribute('aria-valuetext', "5500 degrees, Sun's surface")
  await expect(sentence(page)).toHaveText('Almost everything we know about is a gas.')
  await expect(looks(page, 'liquid').locator('.tile-symbol')).toHaveText(['W', 'Re'])

  // Opening a card and closing it leaves the slider where it was.
  await tile(page, 'W').click()
  await expect(page.locator('dialog')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.locator('dialog')).toHaveCount(0)
  await expect(slider(page)).toHaveValue('100')
})

test('dragging the slider moves only the tiles that change', async ({ page, family }) => {
  await addChildren(family, 'Asha')
  await openTable(page, 'Solid, liquid or gas')
  const box = (await slider(page).boundingBox())!, y = box.y + box.height / 2
  await page.mouse.move(box.x + 22 + (box.width - 44) * 0.4, y)
  await page.mouse.down()
  await page.mouse.move(box.x + 22 + (box.width - 44) * 0.6, y, { steps: 12 })
  await page.mouse.up()
  await expect(slider(page)).toHaveValue('60')
  await expect(tile(page, 'Na')).toHaveClass(/look-liquid.*has-changed/)
  await expect(tile(page, 'Br')).toHaveClass(/look-gas.*has-changed/)
  await expect(tile(page, 'Fe')).not.toHaveClass(/has-changed/)
  await expect(tile(page, 'He')).not.toHaveClass(/has-changed/)
})

test('on a phone, the slider stays in sight, and the tile it talks about slides into view', async ({ page, family }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.setViewportSize({ width: 375, height: 740 })
  await addChildren(family, 'Asha')
  await openTable(page, 'Solid, liquid or gas')
  await page.evaluate(() => scrollTo(0, 420))
  await expect(slider(page)).toBeInViewport({ ratio: 1 })
  const top = await page.evaluate(() => scrollY)
  await page.getByRole('button', { name: 'Lava' }).click()
  await expect(tile(page, 'Au')).toBeInViewport({ ratio: 1 })
  expect(await page.evaluate(() => scrollY)).toBe(top)
  if (process.env.LOOK) await page.screenshot({ path: process.env.LOOK })
})

test('with reading on, the slider speaks one sentence after it comes to rest', async ({ page, family }) => {
  await page.addInitScript(() => {
    const said: string[] = []
    Object.assign(window, { said })
    const voice = { name: 'Test', lang: 'en-IN', localService: true, voiceURI: 'test', default: true }
    Object.defineProperty(window, 'SpeechSynthesisUtterance', { value: class { constructor(public text: string) {} } })
    Object.defineProperty(window, 'speechSynthesis', { value: { getVoices: () => [voice], speak: (u: { text: string }) => said.push(u.text), cancel() {}, addEventListener() {}, removeEventListener() {} } })
  })
  const said = () => page.evaluate(() => (window as unknown as { said: string[] }).said.splice(0))
  await addChildren(family, 'Asha')
  await openTable(page)
  await page.getByRole('button', { name: 'Sounds: on' }).click()
  await page.getByRole('button', { name: 'Read to me: off' }).click()
  await expect.poll(said).toEqual(['The same colour means the same family.'])
  await page.getByRole('button', { name: 'Metal or not' }).click()
  await expect.poll(said).toEqual(['Most elements are metals.'])
  await page.getByRole('button', { name: 'Solid, liquid or gas' }).click()
  await expect.poll(said).toEqual(['In a normal room, most elements are solid.'])
  await slider(page).focus()
  for (let i = 0; i < 20; i++) await page.keyboard.press('ArrowRight') // Past gallium, which is not read out on the way.
  await expect(sentence(page)).toHaveText('The metal sodium has melted.')
  expect(await said()).toEqual(['The metal sodium has melted.'])
})
