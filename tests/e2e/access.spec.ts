import { readFileSync } from 'node:fs'
import AxeBuilder from '@axe-core/playwright'
import type { Page } from '@playwright/test'
import { addChildren, addSession, enterPin, expect, finish, finishPack2, finishPack3, finishPack4, finishPack5, finishPack6, lesson, next, open, openParent, play, setChild, setDay, startChromium, startIodine, startMetals, startPack2, startPack3, startPack4, startPack5, startPack6, startPlatinum, startThreeSteps, startZinc, finishAtoms1, finishAtoms2, startAtoms, startBalance, startElectrons, startNeutrons, startShells, startShell2, finishAtoms3, startRows, startGrabbers, finishAtoms4, test } from './helpers'

const problems = async (page: Page, where: string) => {
  const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze()
  return violations.map((v) => `${where}: ${v.id} - ${v.nodes.slice(0, 3).map((n) => `${n.target} ${n.any[0]?.message ?? ''}`).join(' | ')}`)
}
const still = (page: Page) => page.emulateMedia({ reducedMotion: 'reduce' })

/** Where a child can be. Each is a separate test, so they run side by side. */
const PLACES = [
  ['Pack 1', async () => {}], ['Pack 2', startPack2], ['the metals', startMetals], ['the Pack 2 challenge', finishPack2],
  ['Pack 3', startPack3], ['iodine and fluorine', startIodine], ['the Pack 3 challenge', finishPack3],
  ['Pack 4', startPack4], ['chromium and nickel', startChromium], ['the Pack 4 challenge', finishPack4],
  ['Pack 5', startPack5], ['platinum and gold', startPlatinum], ['the Pack 5 challenge', finishPack5],
  ['Pack 6', startPack6], ['zinc and lead', startZinc], ['the Pack 6 challenge', finishPack6],
  ['the nucleus and protons', startAtoms], ['neutrons', startNeutrons], ['the first atom challenge', finishAtoms1],
  ['electrons', startElectrons], ['balance', startBalance], ['the second atom challenge', finishAtoms2],
  ['shells', startShells], ['shells 2, 3 and 4', startShell2], ['the shells challenge', finishAtoms3],
  ['rows and fizzers', startRows], ['grabbers and loners', startGrabbers], ['the family secret challenge', finishAtoms4],
] as const

for (const [place, start] of PLACES) test(`no accessibility faults in a session: ${place}`, async ({ page, family }) => {
  await still(page)
  await addChildren(family, 'Asha')
  await start(family, 'asha')
  await open(page)
  await play(page, 'Asha')
  const found: string[] = []
  const seen = new Set<string>()
  let lessons = 0
  await finish(page, { wrong: (n) => n === 1, look: async (name) => {
    if (name === 'lesson' ? ++lessons > 9 : seen.has(name)) return
    seen.add(name)
    found.push(...await problems(page, name))
  } })
  found.push(...await problems(page, 'end'))
  expect(found).toEqual([])
})

test('no accessibility faults on the other pages', async ({ page, family }) => {
  await still(page)
  const found: string[] = []
  await page.goto('/')
  await page.locator('.pin-keys').waitFor()
  found.push(...await problems(page, 'pin'))
  await enterPin(page)
  await page.getByLabel('Name or nickname').waitFor()
  found.push(...await problems(page, 'setup'))
  await addChildren(family, 'Asha', 'Ravi', 'Meera', 'Kabir', 'Tara', 'Dev')
  await page.goto('/')
  await expect(page.locator('.player')).toHaveCount(6)
  found.push(...await problems(page, 'players'))
  await page.getByRole('button', { name: 'Asha' }).click()
  await page.locator('.drawer').first().waitFor()
  found.push(...await problems(page, 'home'))
  await page.getByRole('link', { name: 'Explore the table' }).click()
  await page.locator('.tile-cell').first().waitFor()
  found.push(...await problems(page, 'table'))
  await page.getByRole('button', { name: 'Loners' }).click()
  found.push(...await problems(page, 'one family'))
  await page.getByRole('button', { name: 'Show all' }).click()
  await page.getByRole('button', { name: 'Metal or not' }).click()
  found.push(...await problems(page, 'metal or not'))
  await page.getByRole('button', { name: 'Solid, liquid or gas' }).click()
  for (const place of ['Room', 'Lava', "Sun's surface"]) { await page.getByRole('button', { name: place }).click(); found.push(...await problems(page, `slider at ${place}`)) }
  await page.getByRole('button', { name: 'Families' }).click()
  await page.getByRole('button', { name: 'Find' }).click()
  await page.getByRole('button', { name: 'N', exact: true }).click()
  await expect(page.getByRole('button', { name: 'N', exact: true })).toBeFocused()
  found.push(...await problems(page, 'find'))
  await page.getByRole('link', { name: /Niobium/ }).click()
  await page.locator('dialog').waitFor()
  await expect(page.getByText('Niobium is a metal.')).toBeVisible()
  found.push(...await problems(page, 'card'))
  await page.goto('/parent')
  await enterPin(page)
  expect(found).toEqual([])
})

/** Every page of the parent section, with something on it. */
const PARENT_PAGES: [string, (page: Page) => Promise<void>][] = [
  ['the gate', async (page) => { await page.getByRole('link', { name: 'Back to playing' }).click(); await page.getByRole('link', { name: 'Parent' }).click() }],
  ['overview', async (page) => { await enterPin(page); await expect(page.getByText('Missed', { exact: false }).or(page.getByText('Next:')).first()).toBeVisible() }],
  ['one child', async (page) => { await page.getByRole('link', { name: 'See details for Asha' }).click(); await page.getByRole('button', { name: /Show all/ }).click() }],
  ['children', async (page) => { await page.getByRole('link', { name: 'Children', exact: true }).click(); await expect(page.getByText('A hidden child')).toBeVisible() }],
  ['edit', async (page) => { await page.getByRole('link', { name: 'Edit Asha' }).click(); await page.getByRole('button', { name: 'Try each pack first' }).click() }],
  ['delete', async (page) => { await page.getByRole('link', { name: 'Children', exact: true }).click(); await page.getByRole('link', { name: 'Delete Asha' }).click() }],
  ['the PIN again', async (page) => { await page.getByRole('button', { name: 'Delete Asha' }).click(); await enterPin(page, '00000000'); await expect(page.getByText('That PIN is not right.')).toBeVisible() }],
  ['data', async (page) => { await page.getByRole('link', { name: 'Data', exact: true }).click(); await page.locator('input[type=file]').setInputFiles({ name: 'x.json', mimeType: 'application/json', buffer: Buffer.from('{}') }); await expect(page.getByText('That file is not a copy')).toBeVisible() }],
  ['reset', async (page) => { await page.getByRole('link', { name: 'Reset progress for Asha' }).click() }],
  ['change the PIN', async (page) => { await page.getByRole('link', { name: 'Data', exact: true }).click(); await page.getByRole('link', { name: 'Change the PIN' }).click() }],
]
for (const [name, width, height] of [['small phone', 320, 640], ['phone', 390, 844], ['tablet upright', 768, 1024], ['laptop', 1366, 700]] as const) {
  test(`the parent section has no accessibility faults, and fits a ${name}`, async ({ page, family }) => {
    await still(page)
    await page.setViewportSize({ width, height })
    await addChildren(family, 'Asha', 'A name of 24 letters now')
    await finishPack3(family, 'asha')
    for (const n of [1, 2, 3]) await addSession(family, 'asha', `miss-${n}`, n, (day, at) => ({ completed: false, answers: [{ item: 'pt.Ne', task: 'choose', step: 'remember', box: 1, right: false, chose: 'pt.N', daysSinceSeen: 1, day, at }] }))
    await setChild(family, 'a name of 24 letters now', { hidden: true })
    await open(page)
    await openParent(page)
    const found: string[] = []
    for (const [where, go] of PARENT_PAGES) {
      await go(page)
      found.push(...await problems(page, where))
      found.push(...await page.evaluate((w) => {
        const wide = document.documentElement.scrollWidth - document.documentElement.clientWidth
        const small = [...document.querySelectorAll<HTMLElement>('main button, main a, header a, .check')].filter((e) => e.offsetWidth && (e.offsetWidth < 44 || e.offsetHeight < 44)).map((e) => `${e.textContent} ${e.offsetWidth}x${e.offsetHeight}`)
        const cut = [...document.querySelectorAll<HTMLElement>('main *')].filter((e) => e.children.length === 0 && !e.closest('svg, .hidden, .tray-table') && e.getBoundingClientRect().right > innerWidth + 1).map((e) => e.textContent)
        return [...(wide > 0 ? [`${w}: ${wide}px too wide`] : []), ...small.map((s) => `${w}: small ${s}`), ...cut.map((c) => `${w}: cut off ${c}`)]
      }, where))
    }
    expect(found).toEqual([])
  })
}

for (const [name, width, height] of [['small phone', 320, 640], ['phone', 390, 844], ['tablet upright', 768, 1024], ['laptop', 1366, 700]] as const) {
  test(`Explore and the atom workshop have no faults, and fit a ${name}`, async ({ page, family }) => {
    await still(page)
    await page.setViewportSize({ width, height })
    await addChildren(family, 'Asha')
    await startBalance(family, 'asha')
    await open(page)
    await page.getByRole('button', { name: 'Asha' }).click()
    const found: string[] = []
    const check = async (where: string) => {
      found.push(...await problems(page, where))
      found.push(...await page.evaluate((w) => {
        const wide = document.documentElement.scrollWidth - document.documentElement.clientWidth
        const small = [...document.querySelectorAll<HTMLElement>('main button, main a, dialog button')].filter((e) => e.offsetWidth && Math.min(e.offsetWidth, e.offsetHeight) < 44).map((e) => `${w}: small ${e.textContent} ${e.offsetWidth}x${e.offsetHeight}`)
        return [...(wide > 0 ? [`${w}: ${wide}px too wide`] : []), ...small]
      }, where))
    }
    await page.getByRole('link', { name: 'Explore' }).click()
    await check('explore')
    await page.getByRole('link', { name: 'The atom workshop' }).click()
    await expect(page.locator('.shelf-drawer')).toHaveCount(16)
    await check('workshop')
    await page.getByRole('link', { name: /Electrons/i }).click()
    await page.getByRole('button', { name: 'Tell me more' }).click()
    await check('idea card')
    await page.keyboard.press('Escape')
    await expect(page.locator('dialog')).toHaveCount(0)
    await page.goto('/parent')
    await enterPin(page)
    await page.getByRole('link', { name: 'See details for Asha' }).click()
    await expect(page.getByRole('button', { name: 'Phase 2' })).toHaveAttribute('aria-pressed', 'true')
    await check('report')
    await page.getByRole('link', { name: 'Children', exact: true }).click()
    await page.getByRole('link', { name: 'Edit Asha' }).click()
    await check('edit')
    expect(found).toEqual([])
  })
}

test('the Parent link never covers a tile, however many children there are', async ({ page, family }) => {
  await still(page)
  await addChildren(family, 'Asha', 'Ravi', 'Meera', 'Kabir', 'Tara', 'Dev')
  await open(page)
  await expect(page.locator('.player')).toHaveCount(6)
  const clear = () => page.evaluate(() => {
    const link = document.querySelector('.parent-link')!.getBoundingClientRect()
    return [...document.querySelectorAll('.player, .drawer')].every((e) => { const b = e.getBoundingClientRect(); return b.right <= link.left || b.left >= link.right || b.bottom <= link.top || b.top >= link.bottom })
  })
  const sizes = [[320, 568], [390, 664], [768, 1024], [1024, 700], [1366, 700]]
  for (const [width, height] of sizes) { await page.setViewportSize({ width, height }); expect(await clear(), `players at ${width}`).toBe(true) }
  await page.getByRole('button', { name: 'Asha' }).click()
  await page.locator('.drawer').first().waitFor()
  for (const [width, height] of sizes) { await page.setViewportSize({ width, height }); expect(await clear(), `home at ${width}`).toBe(true) }
})

test('the parent section works with only a keyboard', async ({ page, family }) => {
  await addChildren(family, 'Asha', 'Ravi')
  await open(page)
  const press = async (role: 'link' | 'button', name: string) => {
    const target = page.getByRole(role, { name, exact: true })
    await target.waitFor()
    for (let i = 0; i < 90; i++) { if (await target.evaluate((e) => e === document.activeElement)) return page.keyboard.press('Enter'); await page.keyboard.press('Tab') }
    throw new Error(`Tab never reached "${name}"`)
  }
  const { pin } = JSON.parse(readFileSync('scripts/local-family.json', 'utf8'))
  const heading = (name: string) => expect(page.getByRole('heading', { level: 1, name })).toBeFocused()
  await press('link', 'Parent')
  await heading('Parent section')
  await page.keyboard.type(pin)
  await heading('Overview')
  await press('link', 'See details for Asha')
  await heading('Asha')
  await press('link', 'Children')
  await heading('Children')
  await press('link', 'Delete Ravi')
  await heading('Delete Ravi?')
  await press('button', 'Delete Ravi')
  await heading('Delete Ravi?')
  await page.keyboard.type(pin)
  await expect(page.getByText('Ravi was deleted.')).toBeVisible()
  await heading('Children')
  await press('link', 'Back to playing')
  await expect(page.locator('.player')).toHaveText(['Asha'])
})

test('no accessibility faults when a child tries a pack before its lessons', async ({ page, family }) => {
  await still(page)
  await page.setViewportSize({ width: 390, height: 844 })
  await addChildren(family, 'Asha')
  await setChild(family, 'asha', { settings: { autoRead: false, newPerDay: 3, tryFirst: true } })
  await open(page)
  await play(page, 'Asha')
  const found: string[] = []
  await finish(page, { wrong: (n) => n === 1, look: async (name) => { if (name === 'story') found.push(...await problems(page, name)) } })
  await expect(page.getByText('We will learn these next')).toBeVisible()
  found.push(...await problems(page, 'end'))
  expect(found).toEqual([])
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0)
})

test('everything works with a keyboard, and tiles can be dragged', async ({ page, family }) => {
  await addChildren(family, 'Asha')
  await open(page)
  await play(page, 'Asha')
  await next(page); await next(page)
  // Hydrogen up to its home screen, then a real drag.
  await lesson(page, async (name) => {
    if (name !== 'home') return
    const from = (await page.locator('.draggable').boundingBox())!, to = (await page.locator('.home-cell').boundingBox())!
    await page.mouse.move(from.x + 40, from.y + 40)
    await page.mouse.down()
    await page.mouse.move(to.x + 20, to.y + 20, { steps: 8 })
    await page.mouse.up()
    await expect(page.getByText('Number 1 lives here.')).toBeVisible()
    await page.locator('.home-cell').waitFor({ state: 'detached' })
    throw new Error('dragged')
  }).catch((e) => { if (e.message !== 'dragged') throw e })
  await next(page)
  // Helium by keyboard: the number idea, then tap to find out.
  await page.locator('.paper .go').focus()
  await page.keyboard.press('Enter')
  await expect(page.getByText('What makes this balloon float?')).toBeVisible()
  await page.keyboard.press('Tab')
  for (let i = 0; i < 20 && !(await page.evaluate(() => document.activeElement?.matches('.go-tap'))); i++) await page.keyboard.press('Tab')
  await page.keyboard.press('Enter')
  await expect(page.getByText('Helium is lighter than air.')).toBeVisible()

  await page.goto('/periodic-table')
  await page.locator('[data-symbol=H]').focus()
  await page.keyboard.press('ArrowRight')
  await expect(page.locator('[data-symbol=He]')).toBeFocused()
  await page.keyboard.press('ArrowDown')
  await expect(page.locator('[data-symbol=Ne]')).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('dialog')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.locator('dialog')).toHaveCount(0)
  await expect(page.locator('[data-symbol=Ne]')).toBeFocused()
})

const LARGE = '.go:not(.go-small), .card-option, .key, .letter, .slot, .say .speaker, .home-cell, .draggable, .tray, .switch button, .hear'
for (const [name, width, height] of [['tablet', 1024, 700], ['tablet upright', 768, 1024], ['laptop', 1366, 700], ['phone', 375, 740]] as const) {
  test(`fits a ${name}, with big enough targets`, async ({ page, family }) => {
    await still(page)
    await page.setViewportSize({ width, height })
    await addChildren(family, 'Asha', 'Ravi', 'Meera', 'Kabir', 'Tara', 'Dev')
    await open(page)
    await expect(page.locator('.player')).toHaveCount(6)
    const faults: string[] = []
    const check = async (where: string, selector: string, least: number) => {
      const r = await page.evaluate(([sel, min]) => ({
        wide: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        tall: document.documentElement.scrollHeight - document.documentElement.clientHeight,
        small: [...document.querySelectorAll<HTMLElement>(sel as string)].map((e) => ({ c: e.className, w: e.offsetWidth, h: e.offsetHeight })).filter((b) => b.w && Math.min(b.w, b.h) < (min as number)).slice(0, 2),
      }), [selector, least] as const)
      if (r.wide > 0) faults.push(`${where}: page is ${r.wide}px too wide`)
      if (r.small.length) faults.push(`${where}: ${JSON.stringify(r.small)}`)
      // Finding by picture sits under the whole table, so that page may scroll.
      if (r.tall > 60 && width >= 1024 && where !== 'find') faults.push(`${where}: ${r.tall}px too tall`)
    }
    await check('players', '.player', 64)
    await page.getByRole('button', { name: 'Asha' }).click()
    await page.getByRole('link', { name: "Let's go" }).click()
    const seen = new Set<string>()
    await finish(page, { look: async (where) => {
      if (where === 'home' || where === 'place-ask') {
        // The tile and at least one place for it show together, without panning or scrolling.
        await expect(page.locator('.draggable')).toBeInViewport({ ratio: 1 })
        await expect.poll(() => page.locator('.home-cell').evaluateAll((els) => els.some((e) => { const b = e.getBoundingClientRect(); return b.left >= -8 && b.right <= innerWidth + 8 && b.top >= 0 && b.bottom <= innerHeight }))).toBe(true)
      }
      if (where !== 'lesson' && seen.has(where)) return
      seen.add(where)
      await check(where, LARGE, 64)
    } })
    await page.getByRole('link', { name: 'Explore the table' }).click()
    await check('table', '.tile-cell, .family-chip', 44)
    await page.getByRole('button', { name: 'Loners' }).click()
    await expect(page.locator('.tile-cell:not(.is-hidden) .tile-symbol')).toHaveText(['He', 'Ne', 'Ar', 'Kr', 'Xe', 'Rn'])
    await expect(page.locator('[data-symbol=Ne]')).toBeInViewport({ ratio: 1 })
    await page.getByRole('button', { name: 'Loners' }).click()
    await expect(page.locator('.tile-cell.is-hidden')).toHaveCount(0)
    // Colour is never the only sign of a family.
    await expect(page.getByRole('link', { name: 'Neon Loners. Not met yet.' })).toHaveCount(1)
    await check('views', '.views button, .view-bar .go, .view-bar .speaker', 44)
    await page.getByRole('button', { name: 'Metal or not' }).click()
    await check('metal or not', '.tile-cell, .family-chip', 44)
    await page.getByRole('button', { name: 'Solid, liquid or gas' }).click()
    await check('solid, liquid or gas', '.tile-cell, .heat-slider, .heat-places button', 44)
    await page.getByRole('button', { name: 'Families' }).click()
    await page.getByRole('button', { name: 'Find' }).click()
    await check('find', '.finder-letters button', 36)
    const letters = page.locator('.finder-letters button')
    for (const i of [0, 7, 12, (await letters.count()) - 1]) await expect(letters.nth(i)).toBeInViewport({ ratio: 1 })
    await page.getByRole('button', { name: 'O', exact: true }).click()
    await expect(page.locator('[data-symbol=O]')).toBeInViewport({ ratio: 1 })
    expect([...new Set(faults)]).toEqual([])
  })
}

for (const [name, width, height] of [['tablet', 1024, 700], ['tablet upright', 768, 1024], ['laptop', 1366, 700], ['phone', 375, 740]] as const) for (const [place, start] of PLACES.slice(1)) {
  test(`${place} fits a ${name}, right or wrong`, async ({ page, family }) => {
    await still(page)
    await page.setViewportSize({ width, height })
    await addChildren(family, 'Asha')
    await start(family, 'asha')
    await open(page)
    await play(page, 'Asha')
    const faults = new Set<string>()
    let n = 0
    await finish(page, { wrong: () => n++ % 2 === 1, look: async (where) => {
      const r = await page.evaluate((sel) => ({
        wide: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        tall: document.documentElement.scrollHeight - document.documentElement.clientHeight,
        small: [...document.querySelectorAll<HTMLElement>(sel)].filter((e) => e.offsetWidth && Math.min(e.offsetWidth, e.offsetHeight) < 64).map((e) => e.className),
      }), LARGE)
      if (r.wide > 0) faults.add(`${where}: ${r.wide}px too wide`)
      if (r.tall > 60 && width >= 1024) faults.add(`${where}: ${r.tall}px too tall`)
      if (r.small.length) faults.add(`${where}: small ${r.small[0]}`)
    } })
    expect([...faults]).toEqual([])
  })
}

test('reads aloud: symbols are spelled, and questions come before their choices', async ({ page, family }) => {
  await page.addInitScript(() => {
    const said: string[] = []
    Object.assign(window, { said })
    const voice = { name: 'Test', lang: 'en-IN', localService: true, voiceURI: 'test', default: true }
    Object.defineProperty(window, 'SpeechSynthesisUtterance', { value: class { constructor(public text: string) {} } })
    Object.defineProperty(window, 'speechSynthesis', { value: { getVoices: () => [voice], speak: (u: { text: string }) => said.push(u.text), cancel() {}, addEventListener() {}, removeEventListener() {} } })
  })
  const said = () => page.evaluate(() => (window as unknown as { said: string[] }).said.splice(0))
  await addChildren(family, 'Asha')
  await open(page)
  await play(page, 'Asha')
  // The voice waits for a sound to end, and this test taps faster than that. sounds.spec.ts checks the two together.
  await page.getByRole('button', { name: 'Sounds: on' }).click()
  expect(await said()).toEqual([]) // Silent until asked.
  await page.getByRole('button', { name: 'Hear it' }).click()
  expect(await said()).toEqual(['Everything is made of tiny bits called atoms.'])
  await page.getByRole('button', { name: 'Read to me: off' }).click()
  await expect(page.getByRole('button', { name: 'Read to me: on' })).toBeVisible()
  await said()
  await next(page)
  await expect.poll(said).toEqual(['We know 118 kinds of atom.', 'Each kind is called an element.'])
  const all: string[] = []
  await finish(page, { look: async () => { all.push(...await said()) } })
  expect(all).toContain('The short way to write helium is H, E.')
  expect(all.slice(all.indexOf('Memory clue.'), all.indexOf('Memory clue.') + 3)).toEqual(['Memory clue.', 'H for hydro.', 'Hydro means water.'])
  expect(all.join(' ')).not.toMatch(/\[|\]/)
})

test('the top bar shows the whole name at every width, and nothing in it overlaps', async ({ page, family }) => {
  await addChildren(family, 'Lakshmi')
  await startThreeSteps(family, 'lakshmi')
  await open(page)
  await page.getByRole('button', { name: 'Lakshmi' }).click()
  await setDay(page, 16)
  const faults: string[] = []
  for (const place of ['/home', '/periodic-table', '/session']) {
    await page.goto(place)
    await page.locator('.who-name').waitFor()
    if (place === '/session') await expect(page.locator('.steps li')).toHaveCount(3)
    for (const width of [320, 375, 721, 768, 820, 901, 1024, 1440]) {
      await page.setViewportSize({ width, height: 800 })
      faults.push(...await page.evaluate((at) => {
        const name = document.querySelector<HTMLElement>('.who-name')!
        const parts = [...document.querySelectorAll<HTMLElement>('.avatar, .who-name, .who .quiet, .topbar-middle > *, .topbar .toggle, .topbar .round')].map((e) => ({ is: e.className, b: e.getBoundingClientRect() }))
        const found = name.scrollWidth > name.clientWidth ? [`${at}: name is cut`] : []
        parts.forEach((p, i) => parts.slice(i + 1).forEach((q) => {
          if (p.b.left < q.b.right - 1 && q.b.left < p.b.right - 1 && p.b.top < q.b.bottom - 1 && q.b.top < p.b.bottom - 1) found.push(`${at}: ${p.is} overlaps ${q.is}`)
        }))
        if (parts.some((p) => p.b.right > innerWidth || p.b.left < 0)) found.push(`${at}: off the side`)
        return found
      }, `${place} ${width}`))
    }
  }
  expect(faults).toEqual([])
})
