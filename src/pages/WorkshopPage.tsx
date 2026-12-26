import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, Outlet, useNavigate, useParams } from 'react-router'
import { Icon, Specimen } from '../art/icons'
import { Scene } from '../art/scenes'
import { useFamily, usePlayer } from '../app/context'
import { byNumber, ELEMENTS, ideaOf } from '../content'
import type { IdeaContent, Part, Shows } from '../content/types'
import { now, today } from '../data/clock'
import { SessionRecorder } from '../data/recorder'
import { deviceId } from '../data/store'
import { stageOf } from '../engine/schedule'
import type { ItemId } from '../engine/types'
import { atomOf } from '../tasks/atom'
import { child } from '../text/en'
import { AtomPad, type Counts } from '../ui/AtomPad'
import { Clue, clueLines } from '../ui/Clue'
import { Say } from '../ui/Say'
import { play } from '../ui/sounds'
import { TileFace } from '../ui/Tile'
import { TopBar } from '../ui/TopBar'
import { MiniTable } from './EntryPages'

const t = child.atom
const PHASE = 'inside-the-atom'
const FIRST_20 = ELEMENTS.filter((e) => e.neutrons !== undefined)
const MOST: Counts = { p: 20, n: 24, e: 20 }

/** Looking at something already learned counts as seeing it, which matters when measuring long gaps. */
function useSaw(ids: ItemId[]) {
  const { store } = useFamily()
  const player = usePlayer()
  const noted = useRef('')
  const fresh = ids.filter((id) => player.progress[id] && player.progress[id].lastSeen !== today()).join()
  useEffect(() => {
    if (!fresh || noted.current === fresh) return
    noted.current = fresh
    const recorder = new SessionRecorder({
      id: `explore-${deviceId()}-${today()}`, phase: PHASE, kind: 'explore', deviceId: deviceId(), now, others: player.latest,
      save: (session, changed) => store.saveSession(player.child.id, session, changed),
    })
    recorder.saw(...fresh.split(','))
  }, [fresh, player, store])
}

/** Two drawers: the table, and the atom workshop. */
export function ExplorePage() {
  const { packs, progress } = usePlayer()
  if (!packs.some((p) => p.phase === PHASE)) return <Navigate to="/periodic-table" replace />
  return (
    <div className="page">
      <TopBar middle={<h1 className="page-title">{t.explore}</h1>} />
      <main className="home home-even">
        <Link className="drawer" to="/periodic-table">
          <span className="drawer-face"><MiniTable progress={progress} /></span>
          <span className="drawer-label">{child.table.title}</span>
        </Link>
        <Link className="drawer" to="/inside-the-atom">
          <span className="drawer-face"><Scene name="core:middle" /></span>
          <span className="drawer-label">{t.title}</span>
        </Link>
      </main>
    </div>
  )
}

/** A bench to take atoms apart, with no score, and a shelf that fills only by remembering. */
export function WorkshopPage() {
  const { packs, progress } = usePlayer()
  const ideas = packs.filter((p) => p.phase === PHASE).flatMap((p) => p.ideas)
  if (!ideas.length) return <Navigate to="/home" replace />
  return (
    <div className="page page-workshop">
      <TopBar middle={<h1 className="page-title">{t.title}</h1>} />
      <main className="stage stage-workshop">
        <Bench />
        <section className="shelf" aria-labelledby="shelf">
          <h2 id="shelf">{t.shelf}</h2>
          <ul>
            {ideas.map((idea) => {
              const stage = stageOf(progress[idea.id])
              const face = <><Scene name={idea.atom!.lesson.rule.art} /><b>{idea.title}</b><span className="shelf-stage">{stage !== 'new' && <Specimen stage={stage} />}{child.table.stage[stage]}</span></>
              return <li key={idea.id}>{progress[idea.id] ? <Link className={`shelf-drawer stage-${stage}`} to={`/inside-the-atom/${idea.id.slice(3)}`}>{face}</Link> : <div className="shelf-drawer stage-new">{face}</div>}</li>
            })}
          </ul>
        </section>
      </main>
      <Outlet />
    </div>
  )
}

/** Shows only the parts this child has had a lesson about, so the bench never gives the next lesson away. */
function Bench() {
  const { progress } = usePlayer()
  const electrons = !!progress['in.electrons'], neutrons = electrons || !!progress['in.neutrons']
  const shows: Shows = electrons ? 'pne' : neutrons ? 'pn' : 'p'
  const [counts, setCounts] = useState<Counts>(() => atomOf('C'))
  const [open, setOpen] = useState(false)
  const knowsShells = !!progress['in.shells'], shells = knowsShells && open
  useSaw(['in.nucleus', 'in.protons', ...(neutrons ? ['in.neutrons', 'in.decide'] : []), ...(electrons ? ['in.electrons', 'in.balance'] : []), ...(shells ? ['in.shells', 'in.shell-1', 'in.shell-2', 'in.shell-3'] : [])])
  const element = byNumber(counts.p)
  const caption = !element ? t.none : [t.now(element.name.toLowerCase()), electrons && (counts.p === counts.e ? t.even(counts.p) : t.uneven(counts.p, counts.e))].filter(Boolean).join(' ')
  return (
    <section className="paper paper-bench">
      <div className="bench-side">
        <Say lines={[t.bench]} />
        <div className="atom-picker" role="group" aria-label={t.pick}>
          {FIRST_20.map((e) => <button key={e.symbol} type="button" className="tile tile-pick" aria-pressed={counts.p === e.number} onClick={() => { play('place'); setCounts(atomOf(e.symbol)) }}><TileFace symbol={e.symbol} number={e.number} say={e.name} /></button>)}
        </div>
        {knowsShells && <button type="button" className="go go-plain" onClick={() => { play('place'); setOpen(!open) }}>{open ? t.hideShells : t.showShells}</button>}
        <p className="map-note">{t.map}</p>
      </div>
      <AtomPad shells={shells} counts={counts} shows={shows} change={[...shows] as Part[]} most={MOST} caption={caption} onChange={setCounts} />
    </section>
  )
}

/** One idea again: its rule, its clue, and one more true thing. */
export function IdeaCard() {
  const { idea: name = '' } = useParams()
  const { progress, packs } = usePlayer()
  const id = `in.${name}`
  const idea = packs.some((p) => p.ideas.some((i) => i.id === id)) && progress[id] ? ideaOf(id) : undefined
  return idea?.atom ? <OpenIdea key={id} idea={idea} /> : <Navigate to="/inside-the-atom" replace />
}

function OpenIdea({ idea }: { idea: IdeaContent }) {
  const { progress } = usePlayer()
  const go = useNavigate()
  const dialog = useRef<HTMLDialogElement>(null)
  const [more, setMore] = useState(false)
  const { lesson, more: extra } = idea.atom!
  const stage = stageOf(progress[idea.id])
  useSaw([idea.id])
  useEffect(() => { if (!dialog.current?.open) dialog.current?.showModal() }, [])
  return (
    <dialog ref={dialog} className="card" aria-label={idea.title} onClose={() => go('/inside-the-atom')} onClick={(e) => { if (e.target === dialog.current) dialog.current.close() }}>
      <div className="card-body">
        <button type="button" className="round card-close" onClick={() => dialog.current?.close()} aria-label={child.close}><Icon name="close" /></button>
        <div className="card-front">
          <div className="card-picture"><Scene name={lesson.rule.art} /></div>
          <div className="card-words">
            <h2 className="idea-name">{idea.title}</h2>
            <Say lines={lesson.rule.lines.map((l) => l.text)} also={clueLines(idea.id)} />
            <Clue id={idea.id} />
            <p className="card-stage"><Specimen stage={stage} />{child.table.stage[stage]}</p>
            <button type="button" className="go go-plain" aria-expanded={more} onClick={() => setMore(!more)}>{more ? child.card.tellLess : child.card.tellMore}</button>
          </div>
        </div>
        {more && <div className="card-more"><Say lines={extra.map((l) => l.text)} /></div>}
      </div>
    </dialog>
  )
}
