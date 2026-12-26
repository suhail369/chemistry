import { assertFails, assertSucceeds, initializeTestEnvironment, type RulesTestEnvironment } from '@firebase/rules-unit-testing'
import { collection, deleteDoc, doc, getDoc, getDocs, setDoc, writeBatch, type Firestore } from 'firebase/firestore'
import { readFileSync } from 'node:fs'
import { afterAll, beforeAll, beforeEach, describe, it } from 'vitest'

let env: RulesTestEnvironment
const child = {
  schemaVersion: 1, name: 'Asha', colour: 'red', picture: 'kite', hidden: false, createdAt: 1,
  settings: { autoRead: false, newPerDay: 3 }, tricks: {},
}
const progress = {
  schemaVersion: 1, phase: 'periodic-table', item: 'pt.He', box: 1, longTerm: false, nextReview: '2026-12-27',
  lastAnswered: null, lastSeen: '2026-12-26', missedOn: null, timesMissed: 0, answersApplied: 0,
}
const answer = (item: string) => ({ item, task: 'choose', step: 'remember', box: 1, right: true, chose: null, daysSinceSeen: 1, day: '2026-12-26', at: 5 })
const session = (part = {}) => ({
  schemaVersion: 1, id: 's1', phase: 'periodic-table', kind: 'play', deviceId: 'd', localDay: '2026-12-26',
  start: 1, end: 2, activeSeconds: 1, completed: false, learned: [], seen: [], answers: [answer('pt.H')], challenge: null, ...part,
})
const CHILD = 'families/one/children/c1'

beforeAll(async () => {
  env = await initializeTestEnvironment({
    projectId: 'demo-rules',
    firestore: { rules: readFileSync('firestore.rules', 'utf8'), host: '127.0.0.1', port: 8181 },
  })
})
afterAll(() => env.cleanup())
beforeEach(async () => {
  await env.clearFirestore()
  await env.withSecurityRulesDisabled(async (c) => {
    const db = c.firestore() as unknown as Firestore
    await setDoc(doc(db, 'access/parent-one'), { familyId: 'one' })
    await setDoc(doc(db, 'access/parent-two'), { familyId: 'two' })
    await setDoc(doc(db, CHILD), child)
    await setDoc(doc(db, `${CHILD}/sessions/s1`), session())
    await setDoc(doc(db, `${CHILD}/progress/pt.He`), progress)
  })
})
const as = (uid: string | null) => (uid ? env.authenticatedContext(uid) : env.unauthenticatedContext()).firestore() as unknown as Firestore

describe('who gets in', () => {
  const strangers = { 'a visitor without the PIN': null, 'a login that is not on the access list': 'someone', 'another family': 'parent-two' }
  for (const [who, uid] of Object.entries(strangers)) {
    it(`refuses ${who}`, async () => {
      const db = as(uid)
      await assertFails(getDoc(doc(db, 'families/one')))
      await assertFails(getDoc(doc(db, CHILD)))
      await assertFails(getDocs(collection(db, 'families/one/children')))
      await assertFails(getDocs(collection(db, `${CHILD}/sessions`)))
      await assertFails(getDoc(doc(db, `${CHILD}/progress/pt.He`)))
      await assertFails(setDoc(doc(db, 'families/one/children/c2'), child))
      await assertFails(setDoc(doc(db, `${CHILD}/sessions/s2`), session({ id: 's2' })))
      await assertFails(setDoc(doc(db, `${CHILD}/progress/pt.H`), { ...progress, item: 'pt.H' }))
    })
  }
  it('lets nobody add themselves to the access list', async () => {
    for (const uid of [null, 'someone', 'parent-one']) await assertFails(setDoc(doc(as(uid), 'access/someone'), { familyId: 'one' }))
    await assertFails(getDoc(doc(as('someone'), 'access/parent-one')))
    await assertFails(getDocs(collection(as('parent-one'), 'access')))
  })
  it('refuses every other path', async () => {
    await assertFails(setDoc(doc(as('parent-one'), 'anything/else'), { a: 1 }))
    await assertFails(setDoc(doc(as('parent-one'), 'families/one/notes/n'), { a: 1 }))
  })
})

describe('the family itself', () => {
  it('can read and write its own data', async () => {
    const db = as('parent-one')
    await assertSucceeds(getDoc(doc(db, 'access/parent-one')))
    await assertSucceeds(setDoc(doc(db, 'families/one'), { schemaVersion: 1, createdAt: 1 }))
    await assertSucceeds(getDocs(collection(db, 'families/one/children')))
    await assertSucceeds(setDoc(doc(db, 'families/one/children/c2'), child))
    const batch = writeBatch(db)
    batch.set(doc(db, `${CHILD}/sessions/s2`), session({ id: 's2', learned: [{ item: 'pt.H', day: '2026-12-26', at: 3 }] }))
    for (const i of ['pt.H', 'pt.He', 'pt.N', 'pt.O', 'pt.Ne', 'pt.idea.atoms']) batch.set(doc(db, `${CHILD}/progress/${i}`), { ...progress, item: i })
    await assertSucceeds(batch.commit())
  })
  it('can turn sounds on or off, also for a child added before there were sounds', async () => {
    const db = as('parent-one')
    for (const sounds of [false, true]) await assertSucceeds(setDoc(doc(db, CHILD), { ...child, settings: { ...child.settings, sounds } }))
    await assertSucceeds(setDoc(doc(db, CHILD), child))
  })
  it('cannot save the wrong shape', async () => {
    const db = as('parent-one')
    const bad = [{ name: '' }, { name: 'x'.repeat(25) }, { birthday: '2016-01-01' }, { settings: { autoRead: true, newPerDay: 9 } }, { settings: { autoRead: true, newPerDay: 3, sounds: 'loud' } }, { createdAt: 2 }]
    for (const part of bad) await assertFails(setDoc(doc(db, CHILD), { ...child, ...part }))
    for (const part of [{ box: 6 }, { nextReview: 'soon' }, { item: 'pt.H' }, { extra: 1 }]) await assertFails(setDoc(doc(db, `${CHILD}/progress/pt.He`), { ...progress, ...part }))
    for (const part of [{ kind: 'other' }, { id: 'nope' }, { end: 0 }, { answers: 'none' }]) await assertFails(setDoc(doc(db, `${CHILD}/sessions/s3`), session({ id: 's3', ...part })))
  })
  it('can add to a session but never change what is already there', async () => {
    const db = as('parent-one')
    const ref = doc(db, `${CHILD}/sessions/s1`)
    await assertSucceeds(setDoc(ref, session({ end: 9, answers: [answer('pt.H'), answer('pt.He')] })))
    await assertFails(setDoc(ref, session({ end: 9, answers: [answer('pt.He'), answer('pt.He')] })))
    await assertFails(setDoc(ref, session({ end: 9, answers: [] })))
    await assertFails(setDoc(ref, session({ end: 9, localDay: '2026-12-25', answers: [answer('pt.H'), answer('pt.He')] })))
  })
  it('cannot save progress for a child who does not exist', async () => {
    const db = as('parent-one')
    await assertFails(setDoc(doc(db, 'families/one/children/ghost/progress/pt.He'), progress))
    await assertFails(setDoc(doc(db, 'families/one/children/ghost/sessions/s1'), session()))
  })
  it('can open a later phase, but only one this site has', async () => {
    const db = as('parent-one')
    const save = (phases: unknown) => setDoc(doc(db, CHILD), { ...child, settings: { ...child.settings, phases } })
    for (const phases of [[], ['inside-the-atom'], []]) await assertSucceeds(save(phases))
    for (const phases of [['something-else'], ['inside-the-atom', 'inside-the-atom'], ['inside-the-atom', 7], 'inside-the-atom', { a: 'inside-the-atom' }, null, true]) await assertFails(save(phases))
  })
  it('can set a starting point', async () => {
    const db = as('parent-one')
    await assertSucceeds(setDoc(doc(db, CHILD), { ...child, resetAt: 0, deleting: false, settings: { ...child.settings, tryFirst: true } }))
    await assertFails(setDoc(doc(db, CHILD), { ...child, settings: { ...child.settings, tryFirst: 'yes' } }))
    await assertFails(setDoc(doc(db, CHILD), { ...child, resetAt: 'now' }))
  })
})

describe('deleting and resetting', () => {
  /** A login whose PIN was entered this many minutes ago. */
  const after = (minutes: number, uid = 'parent-one') =>
    env.authenticatedContext(uid, { auth_time: Math.floor(Date.now() / 1000) - minutes * 60 }).firestore() as unknown as Firestore
  const fill = (n: number) => env.withSecurityRulesDisabled(async (c) => {
    const db = c.firestore() as unknown as Firestore
    const batch = writeBatch(db)
    for (let i = 0; i < n; i++) batch.set(doc(db, `${CHILD}/sessions/many-${i}`), session({ id: `many-${i}` }))
    await batch.commit()
  })

  it('needs the PIN to have been entered in the last 5 minutes', async () => {
    for (const db of [as('parent-one'), after(6), after(0, 'parent-two'), after(0, 'someone')]) {
      await assertFails(setDoc(doc(db, CHILD), { ...child, deleting: true }))
      await assertFails(setDoc(doc(db, CHILD), { ...child, resetAt: 5 }))
      await assertFails(deleteDoc(doc(db, `${CHILD}/progress/pt.He`)))
      await assertFails(deleteDoc(doc(db, `${CHILD}/sessions/s1`)))
      await assertFails(deleteDoc(doc(db, CHILD)))
    }
  })
  it('deletes a child only after marking it, and sessions first', async () => {
    const db = after(1)
    await assertFails(deleteDoc(doc(db, CHILD)))
    await assertFails(deleteDoc(doc(db, `${CHILD}/sessions/s1`)))
    await assertSucceeds(setDoc(doc(db, CHILD), { ...child, deleting: true }))
    await assertFails(setDoc(doc(db, CHILD), child)) // No way back halfway.
    await assertFails(setDoc(doc(db, `${CHILD}/sessions/s2`), session({ id: 's2' }))) // Another device is still playing.
    await assertFails(setDoc(doc(db, `${CHILD}/progress/pt.He`), progress))
    await assertSucceeds(deleteDoc(doc(db, `${CHILD}/sessions/s1`)))
    await assertSucceeds(deleteDoc(doc(db, `${CHILD}/progress/pt.He`)))
    await assertSucceeds(deleteDoc(doc(db, CHILD)))
    await assertFails(setDoc(doc(db, `${CHILD}/sessions/s2`), session({ id: 's2' })))
  })
  it('resets by date: older sessions can go and cannot come back, newer ones are safe', async () => {
    const db = after(1), later = as('parent-one')
    await assertSucceeds(setDoc(doc(db, CHILD), { ...child, resetAt: 5 }))
    await assertSucceeds(setDoc(doc(later, `${CHILD}/sessions/new`), session({ id: 'new', start: 5, end: 6 })))
    await assertFails(setDoc(doc(later, `${CHILD}/sessions/old`), session({ id: 'old', start: 4, end: 6 })))
    await assertFails(setDoc(doc(later, `${CHILD}/sessions/s1`), session({ end: 9, answers: [answer('pt.H'), answer('pt.He')] })))
    await assertFails(setDoc(doc(later, CHILD), child)) // A device with an older copy of the site cannot undo the reset.
    await assertSucceeds(setDoc(doc(later, CHILD), { ...child, name: 'Ash', resetAt: 5 }))
    await assertFails(deleteDoc(doc(db, `${CHILD}/sessions/new`)))
    await assertSucceeds(deleteDoc(doc(db, `${CHILD}/sessions/s1`)))
  })
  it('clears and restores 100 sessions at a time', async () => {
    const db = after(1)
    await fill(100)
    await assertSucceeds(setDoc(doc(db, CHILD), { ...child, resetAt: 5 }))
    const clear = writeBatch(db), back = writeBatch(db)
    for (let i = 0; i < 100; i++) {
      clear.delete(doc(db, `${CHILD}/sessions/many-${i}`))
      back.set(doc(db, `${CHILD}/sessions/many-${i}`), session({ id: `many-${i}`, answers: Array.from({ length: 30 }, () => answer('pt.H')) }))
    }
    await assertSucceeds(clear.commit())
    await assertSucceeds(setDoc(doc(db, CHILD), { ...child, resetAt: 0 }))
    await assertSucceeds(back.commit())
  })
})
