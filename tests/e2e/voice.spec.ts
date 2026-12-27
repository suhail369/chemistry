import type { Page } from '@playwright/test'
import { addChildren, childDoc, expect, open, openParent, play, test } from './helpers'

interface Said { text: string; voice: string; rate: number }

/** A device with these voices, that writes down what it says. */
const device = (page: Page, voices: [name: string, lang: string][]) => page.addInitScript((list) => {
  const said: unknown[] = []
  const all = list.map(([name, lang]) => ({ name, lang, localService: true, voiceURI: name, default: false }))
  Object.assign(window, { said })
  Object.defineProperty(window, 'SpeechSynthesisUtterance', { value: class { constructor(public text: string) {} } })
  Object.defineProperty(window, 'speechSynthesis', { value: {
    getVoices: () => all, cancel() {}, addEventListener() {}, removeEventListener() {},
    speak: (u: { text: string; voice: { name: string }; rate: number }) => said.push({ text: u.text, voice: u.voice.name, rate: u.rate }),
  } })
}, voices)
const said = (page: Page) => page.evaluate(() => (window as unknown as { said: Said[] }).said.splice(0))

test('a parent chooses the voice and speed for this device, and lessons use them', async ({ page, family }) => {
  await device(page, [['Samantha', 'en-US'], ['Zarvox', 'en-US'], ['Daniel', 'en-GB'], ['Rishi', 'en-IN']])
  await addChildren(family, 'Asha')
  const before = await childDoc(family, 'asha')
  await open(page)
  await openParent(page, 'Data')
  const card = page.locator('.voice-card')
  const button = (name: string | RegExp) => card.getByRole('button', { name })
  await expect(button('Choose for me')).toHaveAttribute('aria-pressed', 'true')
  await expect(button('Choose for me')).toContainText('Now: Rishi')
  await expect(button('Zarvox')).toHaveCount(0)
  expect(await said(page)).toEqual([]) // Silent until asked.

  await button('Daniel').click()
  await expect(button('Daniel')).toHaveAttribute('aria-pressed', 'true')
  await expect(button('Choose for me')).toHaveAttribute('aria-pressed', 'false')
  expect(await said(page)).toEqual(['Helium is a gas.', 'It makes balloons float.'].map((text) => ({ text, voice: 'Daniel', rate: 0.88 })))
  await button('Slow').click()
  expect((await said(page)).map((s) => [s.voice, s.rate])).toEqual([['Daniel', 0.7], ['Daniel', 0.7]])

  // Kept after the site is closed and opened again.
  await page.goto('/')
  await play(page, 'Asha')
  await page.getByRole('button', { name: 'Hear it' }).click()
  expect(await said(page)).toEqual([{ text: 'Everything is made of tiny bits called atoms.', voice: 'Daniel', rate: 0.7 }])
  // It belongs to the device, so nothing about it is saved with the child.
  expect((await childDoc(family, 'asha')).settings).toEqual(before.settings)

  await page.goto('/')
  await openParent(page, 'Data')
  await expect(button('Slow')).toHaveAttribute('aria-pressed', 'true')
  await button('Choose for me').click()
  expect((await said(page))[0]).toMatchObject({ voice: 'Rishi', rate: 0.7 })
})

test('a chosen voice that has gone from the device never leaves a child in silence', async ({ page, family }) => {
  await page.addInitScript(() => localStorage.setItem('element-tray:voice', JSON.stringify({ voice: 'Removed', speed: 'fast' })))
  await device(page, [['Samantha', 'en-US'], ['Daniel', 'en-GB']])
  await addChildren(family, 'Asha')
  await open(page)
  await openParent(page, 'Data')
  await expect(page.getByRole('button', { name: 'Choose for me' })).toHaveAttribute('aria-pressed', 'true')
  await page.getByRole('button', { name: 'helium', exact: true }).click()
  expect((await said(page))[0]).toEqual({ text: 'helium', voice: 'Daniel', rate: 1.05 })
})

test('a device with no voice is not offered a choice', async ({ page, family }) => {
  await device(page, [])
  await addChildren(family, 'Asha')
  await open(page)
  await openParent(page, 'Data')
  await expect(page.getByText('This device has no voice that works offline.')).toBeVisible()
  await expect(page.locator('.voice-card')).toHaveCount(0)
})
