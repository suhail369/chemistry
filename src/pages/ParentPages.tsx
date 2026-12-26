import { useCallback, useEffect, useState, useSyncExternalStore } from 'react'
import { Link, Outlet, useNavigate, useParams } from 'react-router'
import { Icon, Picture } from '../art/icons'
import { useFamily } from '../app/context'
import { contentOf, nameOf, OUTLINES, PACKS } from '../content'
import { setTestDays, testDays, today } from '../data/clock'
import { checkPin, lockDevice } from '../data/pin'
import type { Child } from '../data/records'
import { saving } from '../data/store'
import { daysBetween, type Day } from '../engine/calendar'
import { coreOf, openPack } from '../engine/planner'
import { overview, type NextStep } from '../engine/report'
import { passedPacks, rebuild } from '../engine/schedule'
import type { Session } from '../engine/types'
import { parent as t } from '../text/en'
import { blankChild, ChildForm } from '../ui/ChildForm'
import { PinPad } from '../ui/PinPad'
import { speak, useVoice } from '../ui/speech'

const LOCK_AFTER_MS = 5 * 60_000

/** Asks for the PIN every time. Locks on leaving, or after 5 minutes without a touch. */
export function ParentGate() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!open) return
    let timer = setTimeout(() => setOpen(false), LOCK_AFTER_MS)
    const active = () => { clearTimeout(timer); timer = setTimeout(() => setOpen(false), LOCK_AFTER_MS) }
    window.addEventListener('pointerdown', active)
    window.addEventListener('keydown', active)
    return () => { clearTimeout(timer); window.removeEventListener('pointerdown', active); window.removeEventListener('keydown', active) }
  }, [open])
  const unlock = useCallback(() => setOpen(true), [])
  if (!open) return <main className="plain-page plain-center"><PinPad title={t.section} check={checkPin} onOpen={unlock}><Link className="plain-link" to="/">{t.backToPlaying}</Link></PinPad></main>
  return <main className="plain-page"><Outlet /></main>
}

const ago = (day: Day | null) => {
  if (!day) return t.never
  const n = daysBetween(day, today())
  return n <= 0 ? t.today : n === 1 ? t.yesterday : t.daysAgo(n)
}

function sentence(child: Child, next: NextStep): string {
  switch (next.kind) {
    case 'mixing': return t.nextStep.mixing(child.name, nameOf(next.items[0]), nameOf(next.items[1]))
    case 'missed': return t.nextStep.missed(child.name, nameOf(next.item), contentOf(next.item)?.parentTip ?? '')
    case 'away': return t.nextStep.away(next.days)
    default: return t.nextStep[next.kind]
  }
}

function ChildCard({ child }: { child: Child }) {
  const { store } = useFamily()
  const [sessions, setSessions] = useState<Session[] | null>(null)
  useEffect(() => store.watchSessions(child.id, setSessions), [store, child.id])
  const o = sessions && overview({ sessions, progress: rebuild(sessions), packs: OUTLINES, pack: openPack(OUTLINES, passedPacks(sessions)), today: today() })
  return (
    <article className="plain-card">
      <header><span className={`avatar colour-${child.colour}`}><Picture name={child.picture} /></span><h2>{child.name}</h2><Link className="plain" to={`/parent/children/${child.id}`}>{t.edit}</Link></header>
      {!o ? <p>{t.loading}</p> : (
        <>
          <dl>
            <div><dt>{t.lastPlayed}</dt><dd>{ago(o.lastPlayed)}</dd></div>
            <div><dt>{t.thisWeek}</dt><dd>{o.sessionsThisWeek}</dd></div>
            <div><dt>{t.learning}</dt><dd>{o.stages.learning}</dd></div>
            <div><dt>{t.strong}</dt><dd>{o.stages.strong}</dd></div>
            <div><dt>{t.longTerm}</dt><dd>{o.stages.longTerm}</dd></div>
          </dl>
          <p className="next-step"><strong>{t.next}:</strong> {sentence(child, o.next)}</p>
        </>
      )}
    </article>
  )
}

export function OverviewPage() {
  const { children } = useFamily()
  const saved = useSyncExternalStore(saving.subscribe, saving.isSaved)
  const voice = useVoice()
  const go = useNavigate()
  const [day, setDay] = useState(today())
  const jump = (days: number) => { setTestDays(days); setDay(today()) }
  return (
    <>
      <header className="plain-head"><h1>{t.overview}</h1><p role="status" className={`save-state${saved ? ' is-saved' : ''}`}>{saved && <Icon name="check" />}{saved ? t.saved : t.waiting}</p></header>
      {/* In the order they were added. Children are never ranked. */}
      <div className="plain-cards" key={day}>{children.map((c) => <ChildCard key={c.id} child={c} />)}</div>
      <div className="form-end"><Link className="plain" to="/parent/children/new">{t.addAnother}</Link><Link className="plain" to="/">{t.backToPlaying}</Link></div>

      <section className="plain-card">
        <h2>{t.voiceCheck}</h2>
        <p>{voice ? t.voiceHelp : t.noVoice}</p>
        <div className="choices">{PACKS.flatMap(coreOf).map((id) => <button key={id} type="button" className="plain" onClick={() => speak([nameOf(id), `[${contentOf(id)!.symbol}]`])}><Icon name="speaker" />{nameOf(id)}</button>)}</div>
      </section>
      <section className="plain-card">
        <p>{t.homeScreen}</p>
        <p>{t.lockHelp}</p>
        <button type="button" className="plain" onClick={() => { void lockDevice().then(() => go('/')) }}><Icon name="lock" />{t.lock}</button>
      </section>
      {__TEST_MODE__ && (
        <section className="plain-card test-mode">
          <h2>{t.testMode}</h2>
          <p>{t.testDay(day)}</p>
          <div className="form-end"><button type="button" className="plain-main" onClick={() => jump(testDays() + 1)}>{t.nextDay}</button><button type="button" className="plain" onClick={() => jump(0)}>{t.resetDay}</button></div>
        </section>
      )}
    </>
  )
}

export function EditChildPage() {
  const { store, children } = useFamily()
  const { id } = useParams()
  const go = useNavigate()
  const [start] = useState(() => children.find((c) => c.id === id) ?? blankChild(children))
  return (
    <>
      <h1>{id === 'new' ? t.addChild : t.editChild}</h1>
      <div className="plain-card"><ChildForm start={start} onSave={(c) => { store.saveChild(c); go('/parent') }} onCancel={() => go('/parent')} /></div>
    </>
  )
}
