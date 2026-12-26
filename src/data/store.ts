import { collection, doc, getDocs, onSnapshot, setDoc, updateDoc, waitForPendingWrites, writeBatch } from 'firebase/firestore'
import { SCHEMA_VERSION, type Progress, type ProgressMap, type Session } from '../engine/types'
import { now } from './clock'
import { firebase } from './firebase'
import { readChild, readSession, type Child } from './records'
import { openUpkeep } from './upkeep'

/** How long to wait for a first answer when wifi is on but the internet is not. */
const EMPTY_WAIT_MS = 5000

const DEVICE_KEY = 'element-tray:device'
export function deviceId(): string {
  let id = localStorage.getItem(DEVICE_KEY)
  if (!id) localStorage.setItem(DEVICE_KEY, (id = crypto.randomUUID()))
  return id
}

// ---- "All saved" or "Waiting for internet" ----

let saved = true
let round = 0
const listeners = new Set<() => void>()
const setSaved = (value: boolean) => { saved = value; listeners.forEach((l) => l()) }
function trackSaving() {
  const mine = ++round
  setSaved(false)
  waitForPendingWrites(firebase().db).then(() => { if (mine === round) setSaved(true) }, () => {})
}
export const saving = {
  subscribe: (l: () => void) => { listeners.add(l); return () => { listeners.delete(l) } },
  isSaved: () => saved,
}

/** Reading and writing one family's data. Writes return at once and reach the internet when they can. */
export function openStore(familyId: string) {
  const { db } = firebase()
  const family = doc(db, 'families', familyId)
  const childRef = (id: string) => doc(family, 'children', id)
  trackSaving() // Picks up anything left over from last time.

  return {
    ...openUpkeep(family, trackSaving),
    watchChildren(show: (children: Child[]) => void) {
      return onSnapshot(collection(family, 'children'), { includeMetadataChanges: true }, (snap) => {
        // An empty answer from the offline copy may only mean that nothing has arrived yet.
        if (snap.empty && snap.metadata.fromCache && navigator.onLine) return
        show(snap.docs.map((d) => readChild(d.id, d.data())).filter((c) => !c.deleting).sort((a, b) => a.createdAt - b.createdAt))
      })
    },
    async createFamily() {
      const at = now().getTime()
      await setDoc(family, { schemaVersion: SCHEMA_VERSION, createdAt: at }).catch(() => {}) // Already there is fine.
    },
    addChild({ id, ...child }: Child) {
      void setDoc(childRef(id), child).catch(report)
      trackSaving()
    },
    /** Fails for a child who has been deleted, so an offline device cannot bring one back by accident. */
    saveChild({ id, ...child }: Child) {
      void updateDoc(childRef(id), child).catch(report)
      trackSaving()
    },
    /** Sessions from before a reset are left out, even if another device still has them. */
    watchSessions({ id: childId, resetAt }: Pick<Child, 'id' | 'resetAt'>, show: (sessions: Session[]) => void) {
      let shown = false
      const empty = setTimeout(() => { if (!shown) { shown = true; show([]) } }, EMPTY_WAIT_MS)
      const stop = onSnapshot(collection(childRef(childId), 'sessions'), { includeMetadataChanges: true }, (snap) => {
        // An empty offline copy may only mean that nothing has arrived yet, so wait a little for the server.
        if (!shown && snap.empty && snap.metadata.fromCache && navigator.onLine) return
        if (shown && !snap.docChanges().length) return // Only the saving state changed.
        shown = true
        show(snap.docs.map((d) => readSession(d.id, d.data())).filter((s) => s.start >= resetAt))
      })
      return () => { clearTimeout(empty); stop() }
    },
    /** The session and the progress it changed are saved together or not at all. */
    saveSession(childId: string, session: Session, changed: Progress[]) {
      const batch = writeBatch(db)
      batch.set(doc(childRef(childId), 'sessions', session.id), session)
      for (const p of changed) batch.set(doc(childRef(childId), 'progress', p.item), p)
      void batch.commit().catch(report)
      trackSaving()
    },
    /** If the saved summary disagrees with the sessions, for example after two devices, rewrite it. */
    async repairProgress(childId: string, rebuilt: ProgressMap) {
      const snap = await getDocs(collection(childRef(childId), 'progress'))
      const stored = new Map(snap.docs.map((d) => [d.id, d.data()]))
      const wrong = Object.values(rebuilt).filter((p) => {
        const s = stored.get(p.item)
        return !s || (Object.keys(p) as (keyof Progress)[]).some((k) => s[k] !== p[k])
      })
      if (!wrong.length) return
      const batch = writeBatch(db)
      for (const p of wrong) batch.set(doc(childRef(childId), 'progress', p.item), p)
      void batch.commit().catch(report)
      trackSaving()
    },
  }
}

export type Store = ReturnType<typeof openStore>

function report(e: unknown) {
  console.error('Could not save', e)
}
