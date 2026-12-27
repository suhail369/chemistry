import { addChildren, addSession, answer, childDoc, enterPin, expect, finish, finishPack2, finishPack3, finishPack4, finishPack5, finishPack6, lesson, next, open, openParent, play, saved, setChild, setDay, startPack2, test } from './helpers'

test('the PIN opens the site once, then the parent adds two children', async ({ page }) => {
  await page.goto('/')
  await enterPin(page, '00000000')
  await expect(page.getByText('That PIN is not right. Try again.')).toBeVisible()
  await expect(page.getByText("Who's playing?")).toHaveCount(0)
  await enterPin(page)
  for (const name of ['Asha', 'Ravi']) {
    await page.getByRole('button', { name: 'Save' }).click()
    await expect(page.getByText('Type a name first.')).toBeVisible()
    await page.getByLabel('Name or nickname').fill(name)
    await page.getByRole('button', { name: 'Save' }).click()
    await page.getByRole('button', { name: name === 'Asha' ? 'Add another child' : 'Start playing' }).click()
  }
  await expect(page.locator('.player')).toHaveText(['Asha', 'Ravi'])
  await page.reload()
  await expect(page.locator('.player')).toHaveCount(2) // No PIN the second time.
  await expect(page.locator('.pin-keys')).toHaveCount(0)
})

test('five wrong PINs make the device wait', async ({ page }) => {
  await page.goto('/')
  for (let i = 0; i < 5; i++) {
    await enterPin(page, `0000000${i}`)
    await expect(page.locator('.pin-message')).toHaveText(i < 4 ? /not right/ : /Wait \d+ seconds/)
  }
  await expect(page.locator('.pin-keys').getByRole('button', { name: '1', exact: true })).toBeDisabled()
})

test('day one is saved, and a missed task comes back once', async ({ page, family }) => {
  await addChildren(family, 'Asha')
  await open(page)
  await play(page, 'Asha')
  let missed = false
  const kinds = await finish(page, { wrong: (_, kind) => !missed && ['build', 'spell', 'listen', 'place', 'match', 'fix'].includes(kind) && (missed = true) })
  expect(kinds).toHaveLength(6) // 5 tasks and one second try.
  expect(new Set(kinds).size).toBeGreaterThanOrEqual(3)
  await expect(page.getByText('You know these')).toBeVisible()
  await expect(page.getByText("Let's see these again tomorrow")).toBeVisible()

  await expect.poll(async () => (await saved(family, 'asha', 'sessions'))[0]?.completed).toBe(true)
  const [session] = await saved(family, 'asha', 'sessions')
  expect(session.learned.map((l: any) => l.item)).toEqual(['pt.idea.atoms', 'pt.H', 'pt.idea.number', 'pt.He', 'pt.N', 'pt.idea.states'])
  const progress = await saved(family, 'asha', 'progress')
  expect(progress).toHaveLength(6)
  expect(progress.every((p) => p.box === 1)).toBe(true) // Show what you know never moves a box.
})

test('switching child in the middle of a session never mixes their answers', async ({ page, family }) => {
  await addChildren(family, 'Asha', 'Ravi')
  await open(page)
  await play(page, 'Asha')
  for (let i = 0; i < 2; i++) await next(page) // The atoms idea.
  await lesson(page) // Hydrogen.
  await page.getByRole('button', { name: 'Not you?' }).click()
  await play(page, 'Ravi')
  await expect(page.locator('.who-name')).toHaveText('Ravi')
  await expect(page.getByText('Everything is made of tiny bits called atoms.')).toBeVisible() // Ravi starts at the start.
  await finish(page)

  await expect.poll(async () => (await saved(family, 'ravi', 'progress')).length).toBe(6)
  const asha = await saved(family, 'asha', 'progress')
  expect(asha.map((p) => p.item).sort()).toEqual(['pt.H', 'pt.idea.atoms'])
  expect((await saved(family, 'asha', 'sessions')).flatMap((s) => s.answers)).toHaveLength(0)

  await page.goto('/')
  await page.getByRole('button', { name: 'Asha' }).click()
  await page.getByRole('link', { name: 'Explore the table' }).click()
  await expect(page.locator('.stage-learning.tile')).toHaveCount(1)
})

test('the Pack Challenge can be missed today and passed tomorrow', async ({ page, family }) => {
  test.setTimeout(110_000)
  await addChildren(family, 'Asha')
  await open(page)
  await play(page, 'Asha')
  for (const day of [1, 2]) {
    await finish(page)
    await setDay(page, day)
    await page.goto('/')
    await play(page, 'Asha')
  }
  let n = 0
  const results = async () => (await saved(family, 'asha', 'sessions')).map((s) => s.challenge?.passed).filter((x) => x !== undefined).sort()
  let savedEarly = false
  await finish(page, { wrong: (_, kind) => kind !== 'choose' && ++n <= 3, look: async (name) => {
    if (savedEarly || !name.endsWith('-ask') || !(await page.locator('.runner-side .again').count())) return
    await expect.poll(results).toEqual([false])
    savedEarly = true
  } })
  expect(savedEarly).toBe(true) // The result is safe while the repeats are still on screen.
  await expect(page.getByText("Nearly ready. Let's look at these again.")).toBeVisible()
  await setDay(page, 3)
  await page.goto('/')
  await play(page, 'Asha')
  await finish(page)
  await expect(page.getByText('The shop is open!')).toBeVisible()
  await expect(page.getByText('A new pack is ready.')).toBeVisible()
  await expect.poll(results).toEqual([false, true])
})

test('Pack 2 starts with carbon, and every symbol comes with a memory clue', async ({ page, family }) => {
  await addChildren(family, 'Asha')
  await startPack2(family, 'asha')
  await open(page)
  await play(page, 'Asha')
  await expect(page.getByText('What makes this black line?')).toBeVisible()
  const clues = new Set<string>()
  await finish(page, { look: async (name) => { if (name === 'lesson' && await page.locator('.clue').count()) clues.add(await page.locator('.clue').ariaSnapshot()) } })
  expect([...clues].map((c) => c.replace(/^- paragraph:|[-\s"]|text:|strong:/gm, ''))).toEqual([
    'MemoryclueDrawaCwithcarbon.', 'MemorycluePforpearlyteeth.Teethhavephosphorusinthem.', 'MemoryclueScurlslikeahair.Hairhassulfurinit.',
  ])
  await expect.poll(async () => (await saved(family, 'asha', 'sessions')).flatMap((s) => s.learned.map((l: any) => l.item))).toEqual(expect.arrayContaining(['pt.C', 'pt.P', 'pt.S']))
  await page.goto('/periodic-table/C')
  await expect(page.locator('dialog .clue')).toContainText('Draw a')
})

test('the Pack 2 challenge has 8 tasks, and a missed symbol brings back its clue', async ({ page, family }) => {
  await addChildren(family, 'Asha')
  await finishPack2(family, 'asha')
  await open(page)
  await play(page, 'Asha')
  await expect(page.getByText('The body museum opens soon.')).toBeVisible()
  await next(page)
  await answer(page) // The skeleton.
  await expect(page.locator('.feedback .clue')).toHaveCount(0) // No clue when it is right.
  await page.locator('.feedback .go').click()
  await answer(page, false) // Spelling K.
  await expect(page.locator('.feedback .clue')).toContainText("Potassium's old name was kalium.")
  await page.locator('.feedback .go').click()
  await finish(page)
  await expect(page.getByText('The museum is open!')).toBeVisible()
  await expect(page.getByText('A new pack is ready.')).toBeVisible()
  await expect.poll(async () => (await saved(family, 'asha', 'sessions')).map((s) => s.challenge).filter((c) => c?.pack === 'pt.pack-2').map((c) => [c.right, c.total, c.passed])).toEqual([[7, 8, true]])
})

test('the Pack 3 challenge starts by making salt, and only the missing part counts as missed', async ({ page, family }) => {
  await addChildren(family, 'Asha')
  await finishPack3(family, 'asha')
  await open(page)
  await play(page, 'Asha')
  await expect(page.getByText('Guests are coming to the holiday house.')).toBeVisible()
  await next(page)
  const tile = (symbol: string) => page.locator('.join-tiles .draggable').filter({ has: page.locator('.tile-symbol', { hasText: new RegExp(`^${symbol}\\s*$`) }) })
  const symbols = (await page.locator('.join-tiles .tile-symbol').allInnerTexts()).map((s) => s.trim())
  const other = symbols.find((s) => s !== 'Na' && s !== 'Cl')!
  await tile('Na').dragTo(page.locator('.bowl')) // One by dragging, one with the keyboard.
  await expect(page.locator('.bowl')).toContainText('Na')
  await tile(other).press('Enter')
  await page.locator('.bowl').press('Enter')
  await expect(page.locator('.feedback')).toContainText('Salt is sodium and chlorine, joined up.')
  await expect(page.locator('.bowl')).toContainText('Cl') // The right pair is shown.
  const made = async () => (await saved(family, 'asha', 'sessions')).flatMap((s) => s.answers).filter((a) => a.task === 'join' && a.step === 'challenge').map((a) => [a.item, a.right, a.chose])
  await expect.poll(made).toEqual([['pt.Na', true, null], ['pt.Cl', false, `pt.${other}`]])
  await page.locator('.feedback .go').click()
  await finish(page)
  await expect(page.getByText('The holiday house is ready!')).toBeVisible()
  await expect(page.getByText('A new pack is ready.')).toBeVisible()
  await expect.poll(async () => (await saved(family, 'asha', 'sessions')).map((s) => s.challenge).filter((c) => c?.pack === 'pt.pack-3').map((c) => [c.right, c.total, c.passed])).toEqual([[7, 8, true]])
})

test('the Pack 4 challenge opens the bridge, and sorts metals from every pack so far', async ({ page, family }) => {
  await addChildren(family, 'Asha')
  await finishPack4(family, 'asha')
  await open(page)
  await play(page, 'Asha')
  await expect(page.getByText('A new bridge opens today.')).toBeVisible()
  await next(page)
  const kinds: string[] = []
  await finish(page, { look: async (where) => { if (where.endsWith('-ask')) kinds.push(where.replace('-ask', '')) } })
  expect(kinds).toEqual(['fix', 'spell', 'build', 'fix', 'place', 'match', 'sort', 'listen'])
  await expect(page.getByText('The new bridge is open!')).toBeVisible()
  await expect(page.getByText('A new pack is ready.')).toBeVisible()
  await expect.poll(async () => (await saved(family, 'asha', 'sessions')).map((s) => s.challenge).filter((c) => c?.pack === 'pt.pack-4').map((c) => [c.right, c.total, c.passed])).toEqual([[8, 8, true]])
})

test('the Pack 5 challenge makes the ship shine, and mixes bronze', async ({ page, family }) => {
  await addChildren(family, 'Asha')
  await finishPack5(family, 'asha')
  await open(page)
  await play(page, 'Asha')
  await expect(page.getByText('Here is an old treasure ship.')).toBeVisible()
  await next(page)
  const kinds: string[] = []
  await finish(page, { look: async (where) => {
    if (where.endsWith('-ask')) kinds.push(where.replace('-ask', ''))
    if (where === 'join-done') await expect(page.locator('.feedback')).toContainText('Now they are bronze!')
  } })
  expect(kinds).toEqual(['fix', 'spell', 'join', 'match', 'place', 'fix', 'build', 'listen'])
  await expect(page.getByText('The treasure ship shines again!')).toBeVisible()
  await expect(page.getByText('A new pack is ready.')).toBeVisible()
  await expect.poll(async () => (await saved(family, 'asha', 'sessions')).map((s) => s.challenge).filter((c) => c?.pack === 'pt.pack-5').map((c) => [c.right, c.total, c.passed])).toEqual([[8, 8, true]])
})

test('the last challenge lights up the town, and the site still works when every pack is done', async ({ page, family }) => {
  await addChildren(family, 'Asha')
  await finishPack6(family, 'asha')
  await open(page)
  await play(page, 'Asha')
  await expect(page.getByText('The lights are out in this town.')).toBeVisible()
  await next(page)
  const kinds: string[] = []
  await finish(page, { look: async (where) => {
    if (where.endsWith('-ask')) kinds.push(where.replace('-ask', ''))
    if (where === 'join-done') await expect(page.locator('.feedback')).toContainText('Now they are sand!')
  } })
  expect(kinds).toEqual(['fix', 'spell', 'join', 'match', 'place', 'fix', 'build', 'listen'])
  await expect(page.getByText('The whole town is bright again!')).toBeVisible()
  await expect(page.getByText('You have met 30 elements!')).toBeVisible()
  await expect(page.getByText('A new pack is ready.')).toHaveCount(0)
  await expect.poll(async () => (await saved(family, 'asha', 'sessions')).map((s) => s.challenge).filter((c) => c?.pack === 'pt.pack-6').map((c) => [c.right, c.total, c.passed])).toEqual([[8, 8, true]])

  // No lesson and no challenge is left, so the home page and the next session must cope with that.
  await page.goto('/')
  await page.getByRole('button', { name: 'Asha' }).click()
  await expect(page.locator('.drawer')).toHaveCount(2)
  await page.getByRole('link', { name: "Let's go" }).click()
  await expect(page.getByText('All done for today.')).toBeVisible()
})

test('on a phone, the salt appears above the feedback, not behind it', async ({ page, family }) => {
  await page.setViewportSize({ width: 375, height: 740 })
  await addChildren(family, 'Asha')
  await finishPack3(family, 'asha')
  await open(page)
  await play(page, 'Asha')
  await next(page)
  await answer(page, true)
  await expect(page.locator('.feedback')).toContainText('Now they are salt!')
  const bowl = (await page.locator('.bowl').boundingBox())!, feedback = (await page.locator('.feedback').boundingBox())!
  expect(bowl.y).toBeGreaterThanOrEqual(0)
  expect(bowl.y + bowl.height).toBeLessThanOrEqual(feedback.y + 1)
  await page.waitForTimeout(900)
  if (process.env.LOOK) await page.screenshot({ path: process.env.LOOK })
})

test('on a phone, the feedback never hides the right answer', async ({ page, family }) => {
  await page.setViewportSize({ width: 375, height: 740 })
  await addChildren(family, 'Asha')
  await finishPack4(family, 'asha')
  await open(page)
  await play(page, 'Asha')
  await next(page)
  let checked = 0
  await finish(page, { wrong: () => true, look: async (where) => {
    if (!where.endsWith('-done')) return
    const right = page.locator('.is-right, .bowl, .landed-home').first()
    if (!await right.count()) return // Atoms and trays have no single answer to point at.
    // The answered card moves up a little as it turns green, so wait for it to settle.
    await expect.poll(async () => {
      const box = (await right.boundingBox())!, feedback = (await page.locator('.feedback').boundingBox())!
      return box.y >= 0 && box.y + box.height <= feedback.y + 1 && box.x >= 0 && box.x + box.width <= 375
    }, { message: where }).toBe(true)
    checked++
  } })
  expect(checked).toBeGreaterThanOrEqual(5)
})

test('the "try again" note never sits on the question', async ({ page, family }) => {
  await addChildren(family, 'Asha')
  await finishPack4(family, 'asha')
  await open(page)
  await play(page, 'Asha')
  await next(page)
  let checked = 0
  await finish(page, { wrong: () => true, look: async (where) => {
    const again = page.locator('.again')
    if (!where.endsWith('-ask') || !await again.count()) return
    for (const width of [375, 768, 1024, 1240, 1440]) {
      await page.setViewportSize({ width, height: 800 })
      // Both are measured in the same instant. The page can still be moving to its new width.
      const covered = await page.evaluate(() => {
        const note = document.querySelector('.again')!.getBoundingClientRect(), range = document.createRange()
        range.selectNodeContents(document.querySelector('.task h1')!)
        return [...range.getClientRects()].filter((w) => w.right > note.left && w.left < note.right && w.bottom > note.top && w.top < note.bottom).length
      })
      expect(covered, `${where} at ${width}`).toBe(0)
    }
    await page.setViewportSize({ width: 1024, height: 700 })
    checked++
  } })
  expect(checked).toBe(8)
})

test('two devices on the same day both count', async ({ page, browser, family }) => {
  await addChildren(family, 'Asha')
  const other = await browser.newContext({ viewport: { width: 1024, height: 700 } })
  await other.addInitScript((l) => localStorage.setItem('element-tray:test-login', l), family.login)
  const second = await other.newPage()
  await Promise.all([open(page), open(second)])
  await Promise.all([page, second].map(async (p) => { await play(p, 'Asha'); await next(p); await next(p); await lesson(p) }))
  await expect.poll(async () => (await saved(family, 'asha', 'sessions')).length).toBe(2)
  await finish(page)
  await second.goto('/')
  await play(second, 'Asha')
  await expect(second.getByText('All done for today.')).toBeVisible() // The second device knows what the first one did.
  expect(await saved(family, 'asha', 'progress')).toHaveLength(6)
  await other.close()
})

test('a device with an older site skips what a newer one has taught, and loses none of it', async ({ page, family }) => {
  const faults: string[] = []
  page.on('pageerror', (e) => faults.push(e.message))
  const newer = ['in.not-here-1', 'in.not-here-2', 'in.not-here-3']
  await addChildren(family, 'Asha')
  await setChild(family, 'asha', { settings: { autoRead: false, newPerDay: 3, phases: ['inside-the-atom'] } })
  await addSession(family, 'asha', 'old', 9, (day, at) => ({ learned: ['pt.idea.atoms', 'pt.H', ...newer].map((item, i) => ({ item, day, at: at + i })) }))
  const missed = (day: string, at: number) => newer.map((item, i) => ({ item, task: 'not-here', step: 'remember', box: 1, right: false, chose: newer[(i + 1) % 3], daysSinceSeen: 1, day, at: at + i }))
  for (const n of [4, 3, 2]) await addSession(family, 'asha', `new-${n}`, n, (day, at) => ({ phase: 'inside-the-atom', answers: missed(day, at), challenge: { pack: 'in.pack-not-here', right: 8, total: 8, passed: true, at: at + 9 } }))

  await open(page)
  await play(page, 'Asha')
  await finish(page)
  await expect.poll(async () => (await saved(family, 'asha', 'sessions')).filter((s) => s.completed).length).toBe(5)
  const mine = (await saved(family, 'asha', 'sessions')).find((s) => s.id !== 'old' && !s.id.startsWith('new-'))
  expect(mine.answers.length).toBeGreaterThan(4)
  expect([...mine.answers, ...mine.learned].filter((a: { item: string }) => a.item.startsWith('in.'))).toEqual([])
  const kept = (await saved(family, 'asha', 'progress')).filter((p) => p.item.startsWith('in.'))
  expect(kept.map((p) => [p.item, p.phase, p.timesMissed]).sort()).toEqual(newer.map((i) => [i, 'inside-the-atom', 3]))

  await page.goto('/')
  await openParent(page)
  await expect(page.locator('.next-step')).not.toContainText('not-here')
  await page.getByRole('link', { name: 'See details for Asha' }).click()
  await expect(page.getByRole('heading', { name: 'Activity' })).toBeVisible()
  await expect(page.locator('main')).not.toContainText('not-here')
  await expect(page.locator('.plain-card').filter({ has: page.getByRole('heading', { name: 'Activity' }) })).not.toContainText('hallenge')
  await page.getByRole('link', { name: 'Children', exact: true }).click()
  await page.getByRole('link', { name: 'Edit Asha' }).click()
  await page.getByRole('button', { name: '2', exact: true }).click()
  await page.getByRole('button', { name: 'Save' }).click()
  await expect.poll(() => childDoc(family, 'asha')).toMatchObject({ settings: { newPerDay: 2, phases: ['inside-the-atom'] } })
  expect(faults).toEqual([])
})

test('a session finishes without internet and is saved when it comes back', async ({ page, context, family }) => {
  await addChildren(family, 'Asha')
  await page.goto('http://localhost:5181/')
  await enterPin(page)
  await page.locator('.player').waitFor()
  await page.evaluate(() => navigator.serviceWorker.ready)
  await play(page, 'Asha')
  await context.setOffline(true)
  await finish(page)
  await page.waitForTimeout(250) // The browser needs about a tenth of a second to write to disk.
  await page.reload() // The whole site opens again with no internet.
  await page.getByRole('link', { name: 'Parent' }).or(page.getByRole('button', { name: 'Not you?' })).first().waitFor()
  await page.goto('http://localhost:5181/parent')
  await enterPin(page)
  await expect(page.getByText('Waiting for internet')).toBeVisible()
  await expect(page.locator('dd').first()).toHaveText('Today')
  expect((await saved(family, 'asha', 'sessions')).some((s) => s.completed)).toBe(false)
  await context.setOffline(false)
  await expect(page.getByText('All saved')).toBeVisible({ timeout: 30_000 })
  const sessions = await saved(family, 'asha', 'sessions')
  expect(sessions.map((x) => x.completed)).toEqual([true])
  expect(await saved(family, 'asha', 'progress')).toHaveLength(6)
})

test('the parent section asks for the PIN each time and shows both children plainly', async ({ page, family }) => {
  await addChildren(family, 'Asha', 'Ravi')
  await open(page)
  await page.getByRole('link', { name: 'Parent' }).click()
  await enterPin(page, '00000000')
  await expect(page.getByText('That PIN is not right. Try again.')).toBeVisible()
  await expect(page.locator('.plain-card')).toHaveCount(0)
  await enterPin(page)
  await expect(page.locator('.plain-cards h2')).toHaveText(['Asha', 'Ravi'])
  await expect(page.getByText('Ready for the first session.')).toHaveCount(2)
  await page.getByRole('link', { name: 'Back to playing' }).click()
  await page.getByRole('link', { name: 'Parent' }).click()
  await expect(page.locator('.pin-keys')).toBeVisible()
})
