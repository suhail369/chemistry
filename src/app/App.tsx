import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation } from 'react-router'
import { packsFor } from '../content'
import { lockDevice, watchAccess, type Access } from '../data/pin'
import type { Child } from '../data/records'
import { openStore } from '../data/store'
import { passedPacks, rebuild } from '../engine/schedule'
import type { Session } from '../engine/types'
import { EnterPage, HomePage, PlayersPage, SetupPage } from '../pages/EntryPages'
import { ElementCard } from '../pages/ElementCard'
import { ChildReportPage } from '../pages/parent/ChildReport'
import { ChildrenPage, DeleteChildPage, EditChildPage } from '../pages/parent/Children'
import { ChangePinPage, DataPage, ResetChildPage } from '../pages/parent/Data'
import { OverviewPage } from '../pages/parent/Overview'
import { ParentGate } from '../pages/parent/ParentGate'
import { SessionPage } from '../pages/SessionPage'
import { TablePage } from '../pages/TablePage'
import { ExplorePage, IdeaCard, WorkshopPage } from '../pages/WorkshopPage'
import { parent } from '../text/en'
import { allowSounds } from '../ui/sounds'
import { stopSpeaking } from '../ui/speech'
import { FamilyContext, PlayerContext, useFamily, type Player } from './context'

const PLAYER_KEY = 'element-tray:player'

export function App() {
  const [access, setAccess] = useState<Access>({ state: 'loading' })
  useEffect(() => watchAccess(setAccess), [])
  if (access.state === 'loading') return <Loading />
  if (access.state === 'locked') return <EnterPage />
  if (access.state === 'noAccess') {
    return <main className="plain-page plain-center"><p>{parent.pinErrors.noAccess}</p><button type="button" className="plain" onClick={() => void lockDevice()}>{parent.lock}</button></main>
  }
  return <FamilyRoutes key={access.familyId} familyId={access.familyId} />
}

const Loading = () => <main className="plain-page plain-center"><p role="status">{parent.loading}</p></main>

function FamilyRoutes({ familyId }: { familyId: string }) {
  const store = useMemo(() => openStore(familyId), [familyId])
  const [children, setChildren] = useState<Child[] | null>(null)
  const [playerId, setPlayerId] = useState(() => sessionStorage.getItem(PLAYER_KEY))
  useEffect(() => store.watchChildren(setChildren), [store])
  const family = useMemo(() => children && { store, children }, [store, children])
  if (!family) return <Loading />

  const pick = (id: string | null) => {
    if (id) sessionStorage.setItem(PLAYER_KEY, id)
    else sessionStorage.removeItem(PLAYER_KEY)
    setPlayerId(id)
  }
  const current = family.children.find((c) => c.id === playerId && !c.hidden) ?? null
  return (
    <FamilyContext.Provider value={family}>
      <BrowserRouter>
        <Quiet />
        <Routes>
          <Route path="/setup" element={<SetupPage />} />
          <Route element={family.children.length ? <Outlet /> : <Navigate to="/setup" replace />}>
            <Route path="/" element={<ForgetPlayer forget={() => pick(null)}><PlayersPage onPick={pick} /></ForgetPlayer>} />
            <Route element={current ? <Playing key={`${current.id} ${current.resetAt}`} child={current} /> : <Navigate to="/" replace />}>
              <Route path="/home" element={<HomePage />} />
              <Route path="/session" element={<SessionPage />} />
              <Route path="/periodic-table" element={<TablePage />}><Route path=":symbol" element={<ElementCard />} /></Route>
              <Route path="/explore" element={<ExplorePage />} />
              <Route path="/inside-the-atom" element={<WorkshopPage />}><Route path=":idea" element={<IdeaCard />} /></Route>
            </Route>
            <Route path="/parent" element={<ParentGate />}>
              <Route index element={<OverviewPage />} />
              <Route path="child/:id" element={<ChildReportPage />} />
              <Route path="children" element={<ChildrenPage />} />
              <Route path="children/:id" element={<EditChildPage />} />
              <Route path="children/:id/delete" element={<DeleteChildPage />} />
              <Route path="data" element={<DataPage />} />
              {!__DEMO__ && <Route path="data/pin" element={<ChangePinPage />} />}
              <Route path="data/reset/:id" element={<ResetChildPage />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </FamilyContext.Provider>
  )
}

/** Going back to "Who's playing?" always ends the last child's turn. */
function ForgetPlayer({ forget, children }: { forget: () => void; children: ReactNode }) {
  useEffect(() => { forget() }, []) // Once, on arrival.
  return children
}

/** Stops the voice whenever the page changes. */
function Quiet() {
  const { pathname } = useLocation()
  useEffect(() => stopSpeaking, [pathname])
  return null
}

/** Loads one child's sessions and works out their progress. Remounts when the child changes, or starts afresh. */
function Playing({ child }: { child: Child }) {
  const { store } = useFamily()
  const [sessions, setSessions] = useState<Session[] | null>(null)
  const latest = useRef<Session[]>([])
  const repaired = useRef(false)
  const { id, resetAt } = child
  useEffect(() => store.watchSessions({ id, resetAt }, (s) => { latest.current = s; setSessions(s) }), [store, id, resetAt])

  useEffect(() => { allowSounds(child.settings.sounds); return () => allowSounds(false) }, [child.settings.sounds])

  const player = useMemo<Player | null>(() => {
    if (!sessions) return null
    return { child, sessions, latest: () => latest.current, progress: rebuild(sessions), passed: passedPacks(sessions), packs: packsFor(child.settings.phases) }
  }, [child, sessions])

  useEffect(() => {
    if (!player || repaired.current) return
    repaired.current = true
    void store.repairProgress(child.id, player.progress).catch(() => {}) // Tried again next time.
  }, [player, store, child.id])

  if (!player) return <Loading />
  return <PlayerContext.Provider value={player}><Outlet /></PlayerContext.Provider>
}
