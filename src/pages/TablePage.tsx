import { useState } from 'react'
import { Link, Outlet, useNavigate } from 'react-router'
import { Icon, Specimen } from '../art/icons'
import { Scene } from '../art/scenes'
import { usePlayer } from '../app/context'
import { contentOf, ELEMENTS, nameOf } from '../content'
import { stageOf } from '../engine/schedule'
import { child } from '../text/en'
import { PeriodicGrid } from '../ui/PeriodicGrid'
import { Say } from '../ui/Say'
import { TileFace } from '../ui/Tile'
import { TopBar } from '../ui/TopBar'

const LETTERS = [...new Set(ELEMENTS.map((e) => e.symbol[0]))].sort()
const STAGES = ['new', 'learning', 'strong', 'longTerm'] as const

/** The collector's tray. A specimen is earned only by remembering, never by tapping. */
export function TablePage() {
  const { progress } = usePlayer()
  const go = useNavigate()
  const [finding, setFinding] = useState(false)
  const [letter, setLetter] = useState<string | null>(null)
  const met = Object.keys(progress).filter(contentOf)
  const t = child.table

  const tools = (
    <div className="table-tools">
      {finding ? (
        <>
          <div className="row">
            <Say lines={[t.findLetter]} />
            <button type="button" className="go go-plain go-small" onClick={() => { setFinding(false); setLetter(null) }}>{t.clear}</button>
          </div>
          <div className="finder-letters">{LETTERS.map((l) => <button key={l} type="button" aria-pressed={letter === l} className={letter === l ? 'is-on' : ''} onClick={() => setLetter(letter === l ? null : l)}>{l}</button>)}</div>
        </>
      ) : (
        <>
          <button type="button" className="go go-small" onClick={() => setFinding(true)}><Icon name="find" />{t.find}</button>
          <ul className="legend">{STAGES.map((s) => <li key={s} className={`stage-${s}`}><Specimen stage={s} />{t.stage[s]}</li>)}</ul>
        </>
      )}
    </div>
  )

  return (
    <div className="page page-table">
      <TopBar middle={<h1 className="page-title">{t.title}</h1>} />
      <main className="stage stage-table">
        <PeriodicGrid roving toolsFirst tools={tools} label={t.title} startAt={letter ? ELEMENTS.find((e) => e.symbol[0] === letter)!.symbol : undefined} key={letter ?? ''} tile={(e, tabIndex) => {
          const stage = stageOf(progress[e.id])
          const hidden = !!letter && e.symbol[0] !== letter
          return (
            <Link to={`/periodic-table/${e.symbol}`} data-symbol={e.symbol} tabIndex={hidden ? -1 : tabIndex} className={`tile tile-cell stage-${stage}${hidden ? ' is-hidden' : ''}${letter && !hidden ? ' is-found' : ''}`}>
              <TileFace symbol={e.symbol} number={e.number} name={e.name} say={t.stage[stage]} extra={stage !== 'new' && <Specimen stage={stage} />} />
            </Link>
          )
        }} />
        {finding && met.length > 0 && (
          <section className="finder-pictures">
            <Say lines={[t.findPicture]} auto={false} />
            <div className="row">{met.map((id) => { const c = contentOf(id)!; return <button key={id} type="button" onClick={() => go(`/periodic-table/${c.symbol}`)} aria-label={`${c.pictures[0].label}, ${nameOf(id)}`}><Scene name={c.pictures[0].art} /></button> })}</div>
          </section>
        )}
      </main>
      <Outlet />
    </div>
  )
}
