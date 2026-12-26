import { useEffect, useState, type ComponentProps } from 'react'
import { Link, Outlet, useNavigate } from 'react-router'
import { Icon, Specimen } from '../art/icons'
import { Scene } from '../art/scenes'
import { usePlayer } from '../app/context'
import { contentOf, ELEMENTS, FAMILIES, nameOf, stateAt, type Element, type Family } from '../content'
import { celsiusAt, heatNote, ROOM } from '../content/periodic-table/heat'
import { stageOf } from '../engine/schedule'
import { child } from '../text/en'
import { HeatSlider } from '../ui/HeatSlider'
import { PeriodicGrid } from '../ui/PeriodicGrid'
import { Say } from '../ui/Say'
import { familyStep, tileSound } from '../ui/sounds'
import { speak } from '../ui/speech'
import { TileFace } from '../ui/Tile'
import { TopBar } from '../ui/TopBar'

const LETTERS = [...new Set(ELEMENTS.map((e) => e.symbol[0]))].sort()
const STAGES = ['new', 'learning', 'strong', 'longTerm'] as const
const VIEWS = ['families', 'metal', 'state'] as const
type View = (typeof VIEWS)[number]

/** What a tile's colour can mean. Each has its own pattern and its own note too, so colour is never the only sign. */
const KINDS = ['metal', 'between', 'nonmetal', 'unknown'] as const
const STATES = ['solid', 'liquid', 'gas', 'unknown'] as const
const STEP: Record<string, number | null> = { metal: 0, between: 3, nonmetal: 6, solid: 0, liquid: 4, gas: 8, unknown: null }
/** The two long rows need no button. Their place already sets them apart. */
const KIN: (Family | 'unknown')[] = [...FAMILIES.filter((f) => f !== 'top' && f !== 'bottom'), 'unknown']

/** Remembers whether its look has changed, so only the tiles that melt, boil or freeze move. */
function TableTile({ look, className, ...rest }: ComponentProps<typeof Link> & { look: string }) {
  const [first] = useState(look)
  const [changed, setChanged] = useState(false)
  if (!changed && look !== first) setChanged(true)
  return <Link {...rest} className={`${className} ${look}${changed ? ' has-changed' : ''}`} />
}

/** The collector's tray, in three views. In the first, a tile turns bright, with a mark, only by remembering, never by tapping. */
export function TablePage() {
  const { progress, child: me } = usePlayer()
  const go = useNavigate()
  const [view, setView] = useState<View>('families')
  const [finding, setFinding] = useState(false)
  const [letter, setLetter] = useState<string | null>(null)
  /** One colour picked out of the key. */
  const [only, setOnly] = useState<string | null>(null)
  const [heat, setHeat] = useState(ROOM)
  /** Where the slider came to rest. The sentence waits for this, so it is not read out in pieces. */
  const [settled, setSettled] = useState(ROOM)
  useEffect(() => {
    const wait = setTimeout(() => setSettled(heat), 350)
    return () => clearTimeout(wait)
  }, [heat])

  const met = Object.keys(progress).filter(contentOf)
  const t = child.table
  const showAll = () => { setFinding(false); setLetter(null); setOnly(null) }

  const groupOf = (e: Element): string => (view === 'families' ? e.family : view === 'metal' ? e.kind : stateAt(e, celsiusAt(heat))) ?? 'unknown'
  const nameOfGroup = (g: string) => (view === 'families' ? t.family[g as Family].name : view === 'metal' ? t.kind[g as keyof typeof t.kind] : t.state[g as keyof typeof t.state])
  const lookOf = (g: string) => (view === 'families' ? `family-${g}` : `look look-${g}`)
  const stepOf = (g: string) => (view === 'families' ? familyStep(g as Family) : STEP[g])

  const note = heatNote(celsiusAt(settled))
  const about = view === 'state' && !finding && heat === settled ? Object.keys(note.about) : []
  const shown = (e: Element) => (letter ? e.symbol[0] === letter : !only || groupOf(e) === only)

  const bar = (
    <div className="view-bar">
      <div className="views" role="group" aria-label={t.views}>
        {VIEWS.map((v) => <button key={v} type="button" aria-pressed={view === v} className={view === v ? 'is-on' : ''} onClick={() => { setView(v); showAll() }}>{t.view[v]}</button>)}
      </div>
      {finding || only
        ? <button type="button" className="go go-plain go-small go-tool" onClick={showAll}>{t.clear}</button>
        : <button type="button" className="go go-plain go-small go-tool" onClick={() => setFinding(true)}><Icon name="find" /><span className="go-text">{t.find}</span></button>}
      <Say live lines={[finding ? t.findLetter : view === 'state' ? note.line.text : t.says[view]]} />
    </div>
  )

  const tools = (
    <div className={`table-tools${finding ? '' : ' table-key'}${!finding && view === 'state' ? ' table-heat' : ''}`}>
      {finding ? (
        <div className="finder-letters">{LETTERS.map((l) => <button key={l} type="button" aria-pressed={letter === l} className={letter === l ? 'is-on' : ''} onClick={() => setLetter(letter === l ? null : l)}>{l}</button>)}</div>
      ) : view === 'state' ? (
        <HeatSlider step={heat} onStep={setHeat} />
      ) : (
        <div className={`families${view === 'metal' ? ' families-kind' : ''}`} role="group" aria-label={t.families}>
          {(view === 'families' ? KIN : KINDS).map((g) => (
            <button key={g} type="button" className={`family-chip ${lookOf(g)}${only && only !== g ? ' is-off' : ''}`} aria-pressed={only === g} {...tileSound(stepOf(g))} onClick={() => {
              setOnly(only === g ? null : g)
              if (only !== g && me.settings.autoRead) speak([nameOfGroup(g)])
            }}>{nameOfGroup(g).split(' ').map((w) => <span key={w}>{w} </span>)}</button>
          ))}
        </div>
      )}
    </div>
  )

  const foot = view === 'families'
    ? <ul className="legend">{STAGES.map((s) => <li key={s}><span className={`sample family-middle stage-${s}`} aria-hidden="true">{s !== 'new' && <Specimen stage={s} />}</span>{t.stage[s]}</li>)}</ul>
    : view === 'state' && <ul className="legend">{STATES.map((s) => <li key={s}><span className={`sample look look-${s}`} aria-hidden="true" />{t.state[s]} <b className="legend-count">{ELEMENTS.filter((e) => groupOf(e) === s).length}</b></li>)}</ul>

  return (
    <div className={`page page-table view-${view}`}>
      <TopBar middle={<h1 className="page-title">{t.title}</h1>} />
      <main className="stage stage-table">
        {bar}
        <PeriodicGrid roving tools={tools} foot={foot || undefined} label={t.title} tint={(e) => lookOf(groupOf(e))} startAt={letter || only ? ELEMENTS.find(shown)?.symbol : undefined} pointAt={about[0]} tile={(e, tabIndex) => {
          const group = groupOf(e)
          const stage = stageOf(progress[e.id])
          const hidden = !shown(e)
          return (
            <TableTile key={view} to={`/periodic-table/${e.symbol}`} data-symbol={e.symbol} tabIndex={hidden ? -1 : tabIndex} {...(hidden ? {} : tileSound(stepOf(group)))} look={lookOf(group)}
              className={`tile tile-cell${view === 'families' ? ` stage-${stage}` : ''}${hidden ? ' is-hidden' : ''}${(letter && !hidden) || about.includes(e.symbol) ? ' is-found' : ''}`}>
              <TileFace symbol={e.symbol} number={e.number} name={e.name} say={view === 'families' ? `${nameOfGroup(group)}. ${t.stage[stage]}.` : `${nameOfGroup(group)}.`} extra={view === 'families' && stage !== 'new' && <Specimen stage={stage} />} />
            </TableTile>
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
