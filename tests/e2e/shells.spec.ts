import { addChildren, expect, finish, finishAtoms3, finishAtoms4, next, open, play, saved, startBalance, startShell2, test } from './helpers'
import type { Page } from '@playwright/test'

const shell = (page: Page, n: number) => page.locator(`[data-drop="${n}"]`)
/** Drags the waiting electron to the top of a shell's band, where no other shell covers it. */
async function drag(page: Page, to: number) {
  await page.locator('.electron.draggable').hover() // Waits for it to stop sliding back.
  const from = (await page.locator('.electron.draggable').boundingBox())!, band = (await shell(page, to).boundingBox())!
  await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2)
  await page.mouse.down()
  await page.mouse.move(band.x + band.width / 2, band.y + 26, { steps: 6 })
  await page.mouse.up()
}

test('the shells and family secret challenges can be passed, and the last ends the phase', async ({ page, family }) => {
  await addChildren(family, 'Asha', 'Ravi')
  await finishAtoms3(family, 'asha')
  await finishAtoms4(family, 'ravi')
  await open(page)
  await play(page, 'Asha')
  await finish(page)
  await expect(page.getByText('Every shell is packed!')).toBeVisible()
  await expect(page.getByText('A new pack is ready.')).toBeVisible()
  await page.goto('/')
  await play(page, 'Ravi')
  await finish(page)
  await expect(page.getByText('The big order is ready!')).toBeVisible()
  await expect(page.getByText('You know 16 ideas about atoms!')).toBeVisible()
  await expect.poll(async () => (await saved(family, 'ravi', 'sessions')).flatMap((s) => (s.challenge?.passed ? [s.challenge.pack] : [])).sort()).toContain('in.pack-4')
})

test('an electron put too far out slides back, says why, and the task comes back once', async ({ page, family }) => {
  await addChildren(family, 'Asha')
  await finishAtoms3(family, 'asha')
  await open(page)
  await play(page, 'Asha')
  await next(page)
  await expect(page.locator('.task-fill')).toContainText('Fill its shells.')
  await drag(page, 3)
  await expect(page.locator('.shell-note')).toContainText('Shell 1 still has room.')
  await expect(shell(page, 3)).toHaveAccessibleName('Shell 3, 0 electrons')
  await expect(page.getByText('4 left')).toBeVisible()
  await drag(page, 1)
  await expect(shell(page, 1)).toHaveAccessibleName('Shell 1, 1 electron')
  await expect(page.locator('.shell-note')).not.toContainText('still has room')
  // Tap the electron, then the shell.
  await page.locator('.electron').click()
  await shell(page, 1).click()
  await expect(shell(page, 1)).toHaveAccessibleName('Shell 1, 2 electrons')
  await shell(page, 1).click()
  await expect(page.locator('.shell-note')).toContainText('Shell 1 is full.')
  // The keyboard works too.
  await shell(page, 2).focus()
  await page.keyboard.press('Enter')
  await page.keyboard.press('Enter')
  await expect(page.locator('.feedback')).toContainText('The last electron is in shell 2.')
  await expect(page.locator('.feedback')).toContainText('Not this time')
  await page.locator('.feedback .go').click()
  expect((await finish(page))).toHaveLength(8) // Seven more, and the missed one again.
  await expect(page.getByText('Every shell is packed!')).toBeVisible()
})

test('the bench shows shells only once they are taught', async ({ page, family }) => {
  await addChildren(family, 'Asha', 'Ravi')
  await startShell2(family, 'asha')
  await startBalance(family, 'ravi')
  await open(page)
  await page.getByRole('button', { name: 'Ravi' }).click()
  await page.goto('/inside-the-atom')
  await expect(page.getByRole('group', { name: 'Electrons' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Show shells' })).toHaveCount(0)
  await page.goto('/')
  await page.getByRole('button', { name: 'Asha' }).click()
  await page.goto('/inside-the-atom')
  await page.getByRole('button', { name: 'Sodium' }).click()
  await page.getByRole('button', { name: 'Show shells' }).click()
  await expect(page.getByRole('button', { name: 'Hide shells' })).toBeVisible()
  await expect(page.locator('.atom-well .atom-bit')).toHaveCount(11)
  await expect.poll(async () => (await saved(family, 'asha', 'sessions')).filter((s) => s.kind === 'explore').flatMap((s) => s.seen.map((m: any) => m.item))).toEqual(expect.arrayContaining(['in.shells', 'in.shell-1']))
})
