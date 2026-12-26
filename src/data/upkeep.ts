import { collection, deleteDoc, doc, getDocs, getDocsFromServer, limit, orderBy, query, setDoc, where, writeBatch, type CollectionReference, type DocumentReference, type Query } from 'firebase/firestore'
import { rebuild } from '../engine/schedule'
import type { Session } from '../engine/types'
import { now } from './clock'
import { makeFile, type ChildFile } from './child-file'
import { readChild, readSession, type Child } from './records'

const WAIT_MS = 20_000
const AT_ONCE = 100

/** Writes normally wait quietly for the internet. Here the parent must know it really happened. */
function sure<T>(work: Promise<T>): Promise<T> {
  return Promise.race([work, new Promise<never>((_, fail) => setTimeout(() => fail(new Error('No answer from the internet')), WAIT_MS))])
}

const longer = (a: Session, b: Session) => a.answers.length + a.learned.length + a.seen.length > b.answers.length + b.learned.length + b.seen.length

/** Deleting, resetting, downloading and restoring one child. The security rules want a fresh PIN for all but downloading. */
export function openUpkeep(family: DocumentReference, trackSaving: () => void) {
  const db = family.firestore
  const childRef = (id: string) => doc(family, 'children', id)
  const part = (id: string, name: 'sessions' | 'progress'): CollectionReference => collection(childRef(id), name)
  const save = ({ id, ...child }: Child) => sure(setDoc(childRef(id), child))

  async function empty(q: Query) {
    for (;;) {
      const found = await sure(getDocsFromServer(query(q, limit(AT_ONCE))))
      if (found.empty) return
      const batch = writeBatch(db)
      found.docs.forEach((d) => batch.delete(d.ref))
      await sure(batch.commit())
    }
  }

  const before = ({ id, resetAt }: Child) => query(part(id, 'sessions'), where('start', '<', resetAt))
  /** Progress goes first. Old sessions still there then show that a reset was cut off. Newer progress comes back by itself from its sessions. */
  async function clearOld(child: Child) {
    await empty(part(child.id, 'progress'))
    await empty(before(child))
    // Past the sessions of a clock that ran ahead, and now back to the real time so that new ones count.
    const at = now().getTime()
    if (child.resetAt > at) await save({ ...child, resetAt: at })
  }
  async function remove(child: Child) {
    await empty(part(child.id, 'sessions'))
    await empty(part(child.id, 'progress'))
    await sure(deleteDoc(childRef(child.id)))
  }

  /** Finishes any deleting or resetting that was cut off halfway. Needs a fresh PIN. */
  async function tidy() {
    const children = (await sure(getDocsFromServer(collection(family, 'children')))).docs.map((d) => readChild(d.id, d.data()))
    for (const c of children) {
      if (c.deleting) await remove(c)
      else if (c.resetAt > now().getTime() || (c.resetAt && !(await sure(getDocsFromServer(query(before(c), limit(1))))).empty)) await clearOld(c)
    }
  }

  return {
    tidy,
    /** The child disappears everywhere at once. Then every session and progress record goes, and the child last. */
    async deleteChild(child: Child) {
      await save({ ...child, deleting: true })
      await remove(child)
    },
    /** Old sessions stop counting at once, also on other devices. Name, picture and settings stay. */
    async resetChild(child: Child) {
      const [last] = (await sure(getDocsFromServer(query(part(child.id, 'sessions'), orderBy('start', 'desc'), limit(1))))).docs
      const fresh = { ...child, tricks: {}, resetAt: Math.max(now().getTime(), last ? readSession(last.id, last.data()).start + 1 : 0) }
      await save(fresh)
      await clearOld(fresh)
    },
    async downloadChild(child: Child): Promise<ChildFile> {
      const snap = await getDocs(part(child.id, 'sessions'))
      if (snap.empty && snap.metadata.fromCache) throw new Error('This device has no copy, and there is no internet')
      return makeFile(child, snap.docs.map((d) => readSession(d.id, d.data())).filter((s) => s.start >= child.resetAt), now())
    },
    /** Adds what is missing. Nothing newer is ever lost or overwritten. */
    async restoreChild(file: ChildFile) {
      await tidy()
      const { id } = file.child
      const there = (await sure(getDocsFromServer(collection(family, 'children')))).docs.find((d) => d.id === id)
      const present = there && readChild(id, there.data())
      await save(present ? { ...present, tricks: { ...file.child.tricks, ...present.tricks }, resetAt: 0 } : { ...file.child, resetAt: 0, deleting: false })

      const have = new Map((await sure(getDocsFromServer(part(id, 'sessions')))).docs.map((d) => [d.id, readSession(d.id, d.data())]))
      const missing = file.sessions.filter((s) => { const mine = have.get(s.id); return !mine || longer(s, mine) })
      for (let i = 0; i < missing.length; i += AT_ONCE) {
        const batch = writeBatch(db)
        for (const s of missing.slice(i, i + AT_ONCE)) batch.set(doc(part(id, 'sessions'), s.id), s)
        await sure(batch.commit())
      }
      for (const s of missing) have.set(s.id, s)
      const batch = writeBatch(db)
      for (const p of Object.values(rebuild([...have.values()]))) batch.set(doc(part(id, 'progress'), p.item), p)
      await sure(batch.commit())
      trackSaving()
    },
  }
}
