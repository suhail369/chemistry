import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { Icon, Picture } from '../art/icons'
import { Scene, StoryPicture } from '../art/scenes'
import { useFamily, usePlayer } from '../app/context'
import { ELEMENTS, faceOf } from '../content'
import { today } from '../data/clock'
import { enterPin } from '../data/pin'
import { openPack, planSession } from '../engine/planner'
import type { ProgressMap } from '../engine/types'
import { child, parent } from '../text/en'
import { blankChild, ChildForm } from '../ui/ChildForm'
import { PinPad } from '../ui/PinPad'
import { TopBar } from '../ui/TopBar'

/** The first screen on a new device. Nothing else is visible until the PIN is right. */
export const EnterPage = () => <main className="plain-page plain-center"><PinPad title={parent.welcome} check={enterPin} /></main>

export function SetupPage() {
  const { store, children } = useFamily()
  const go = useNavigate()
  const [adding, setAdding] = useState(true)
  const [draft, setDraft] = useState(() => blankChild(children))
  return (
    <main className="plain-page">
      <h1>{parent.setupTitle}</h1>
      <p>{parent.setupIntro}</p>
      {children.length > 0 && <ul className="setup-list">{children.map((c) => <li key={c.id}><span className={`avatar colour-${c.colour}`}><Picture name={c.picture} /></span>{c.name}</li>)}</ul>}
      {adding ? (
        <div className="plain-card">
          <h2>{parent.addChild}</h2>
          <ChildForm key={draft.id} start={draft} onSave={async (c) => {
            await Promise.race([store.createFamily(), new Promise((r) => setTimeout(r, 1500))])
            store.addChild(c)
            setDraft(blankChild([...children, c]))
            setAdding(false)
          }} onCancel={children.length ? () => setAdding(false) : undefined} />
        </div>
      ) : (
        <div className="form-end">
          <button type="button" className="plain-main" onClick={() => go('/')}>{parent.finish}</button>
          <button type="button" className="plain" onClick={() => setAdding(true)}>{parent.addAnother}</button>
        </div>
      )}
    </main>
  )
}

/** Children tap their tile. They never sign in. */
export function PlayersPage({ onPick }: { onPick: (id: string) => void }) {
  const { children } = useFamily()
  const go = useNavigate()
  const shown = children.filter((c) => !c.hidden)
  return (
    <main className="players">
      <h1>{shown.length ? child.whosPlaying : child.nobody}</h1>
      <div className={`player-tiles count-${Math.min(shown.length, 6)}`}>
        {shown.map((c, i) => (
          <button key={c.id} type="button" className={`player colour-${c.colour}`} style={{ animationDelay: `${i * 60}ms` }} onClick={() => { onPick(c.id); go('/home') }}>
            <Picture name={c.picture} />
            <span>{c.name}</span>
          </button>
        ))}
      </div>
      {__DEMO__ && <p className="demo-note">{parent.demo}</p>}
      <Link className="parent-link" to="/parent"><Icon name="lock" />{parent.link}</Link>
    </main>
  )
}

export const MiniTable = ({ progress }: { progress: ProgressMap }) => (
  <span className="mini-table">{ELEMENTS.map((e) => <i key={e.symbol} className={`family-${e.family ?? 'unknown'}${progress[e.id] ? ' is-met' : ''}`} style={{ gridRow: e.row, gridColumn: e.col }} />)}</span>
)

/** Shows what comes next, so the picture is new each day. */
export function HomePage() {
  const { child: me, progress, passed, sessions, packs } = usePlayer()
  const plan = planSession({ today: today(), progress, sessions, packs, passed, ...me.settings })
  const upNext = plan.learn.find(faceOf) ?? plan.remember.find(faceOf)
  const more = packs.some((p) => p.phase !== 'periodic-table')
  const { story } = openPack(packs, passed) ?? packs.at(-1)!
  return (
    <div className="page">
      <TopBar home={false} />
      <main className="home">
        <h1 className="hidden">{me.name}</h1>
        <Link className="drawer drawer-main" to="/session">
          <span className="drawer-face">{upNext ? <Scene name={faceOf(upNext)!} /> : <StoryPicture name={story.art} ready={8} />}</span>
          <span className="drawer-label">{child.letsGo}<Icon name="next" /></span>
        </Link>
        <Link className="drawer" to={more ? '/explore' : '/periodic-table'}>
          <span className="drawer-face"><MiniTable progress={progress} /></span>
          <span className="drawer-label">{more ? child.atom.explore : child.explore}</span>
        </Link>
      </main>
      <Link className="parent-link" to="/parent"><Icon name="lock" />{parent.link}</Link>
    </div>
  )
}
