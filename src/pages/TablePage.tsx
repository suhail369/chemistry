import { useState } from 'react'
import { Link, Outlet, useNavigate } from 'react-router'
import { Icon, Specimen } from '../art/icons'
import { Scene } from '../art/scenes'
import { usePlayer } from '../app/context'
import { contentOf, ELEMENTS, FAMILIES, nameOf, type Family } from '../content'
import { stageOf } from '../engine/schedule'
import { child } from '../text/en'
import { PeriodicGrid } from '../ui/PeriodicGrid'
import { Say } from '../ui/Say'
import { familySound } from '../ui/sounds'
import { speak } from '../ui/speech'
import { TileFace } from '../ui/Tile'
import { TopBar } from '../ui/TopBar'

const LETTERS = [...new Set(ELEMENTS.map((e) => e.symbol[0]))].sort()
const STAGES = ['new', 'learning', 'strong', 'longTerm'] as const
/** The two long rows need no button. Their place already sets them apart. */
const KEY: (Family | 'unknown')[] = [...FAMILIES.filter((f) => f !== 'top' && f !== 'bottom'), 'unknown']

/** The collector's tray. Colour shows the family. A tile turns bright, with a mark, only by remembering, never by tapping. */
export function TablePage() {
  const { progress, child: me } = usePlayer()
  const go = useNavigate()
  const [finding, setFinding] = useState(false)
  const [letter, setLetter] = useState<string | null>(null)
  const [family, setFamily] = useState<Family | 'unknown' | null>(null)
  const met = Object.keys(progress).filter(contentOf)
  const t = child.table

  const tools = (
    <div className={`table-tools${finding ? '' : ' table-key'}`}>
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
          {family
            ? <button type="button" className="go go-plain go-small go-tool" onClick={() => setFamily(null)}>{t.clear}</button>
            : <button type="button" className="go go-plain go-small go-tool" onClick={() => setFinding(true)}><Icon name="find" />{t.find}</button>}
          <div className="families" role="group" aria-label={t.families}>
            {KEY.map((f) => (
              <button key={f} type="button" className={`family-chip family-${f}${family && family !== f ? ' is-off' : ''}`} aria-pressed={family === f} {...familySound(f)} onClick={() => {
                setFamily(family === f ? null : f)
                if (family !== f && me.settings.autoRead) speak([t.family[f].name])
              }}>{t.family[f].name.split(' ').map((w) => <span key={w}>{w} </span>)}</button>
            ))}
          </div>
        </>
      )}
    </div>
  )

  const foot = <ul className="legend">{STAGES.map((s) => <li key={s}><span className={`sample family-middle stage-${s}`} aria-hidden="true">{s !== 'new' && <Specimen stage={s} />}</span>{t.stage[s]}</li>)}</ul>
  const shown = (e: (typeof ELEMENTS)[number]) => (letter ? e.symbol[0] === letter : !family || (e.family ?? 'unknown') === family)

  return (
    <div className="page page-table">
      <TopBar middle={<h1 className="page-title">{t.title}</h1>} />
      <main className="stage stage-table">
        <PeriodicGrid roving tools={tools} foot={foot} label={t.title} startAt={letter || family ? ELEMENTS.find(shown)!.symbol : undefined} tile={(e, tabIndex) => {
          const stage = stageOf(progress[e.id])
          const hidden = !shown(e)
          const kin = e.family ?? 'unknown'
          return (
            <Link to={`/periodic-table/${e.symbol}`} data-symbol={e.symbol} tabIndex={hidden ? -1 : tabIndex} {...(hidden ? {} : familySound(kin))} className={`tile tile-cell family-${kin} stage-${stage}${hidden ? ' is-hidden' : ''}${letter && !hidden ? ' is-found' : ''}`}>
              <TileFace symbol={e.symbol} number={e.number} name={e.name} say={`${t.family[kin].name}. ${t.stage[stage]}.`} extra={stage !== 'new' && <Specimen stage={stage} />} />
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
