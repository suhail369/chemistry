import { useState, type ReactNode } from 'react'
import { Icon } from '../art/icons'
import { Scene } from '../art/scenes'
import { byNumber, contentOf, getElement, ideaOf, nameOf } from '../content'
import type { ItemId } from '../engine/types'
import { child } from '../text/en'
import { Clue, clueLines } from './Clue'
import { Draggable } from './Draggable'
import { PeriodicGrid } from './PeriodicGrid'
import { ProtonPad } from './ProtonPad'
import { Say } from './Say'
import { play } from './sounds'
import { TileFace } from './Tile'

export const Next = ({ onClick }: { onClick: () => void }) => (
  <button type="button" className="go" onClick={onClick}>{child.next}<Icon name="next" /></button>
)

export const Screen = ({ picture, children }: { picture: ReactNode; children: ReactNode }) => (
  <section className="paper paper-lesson">
    <div className="picture">{picture}</div>
    <div className="words">{children}</div>
  </section>
)

/** Four short screens: meet it, what it is like, its number, its symbol and home. */
export function ElementLesson({ id, met, onDone }: { id: ItemId; met: ItemId[]; onDone: () => void }) {
  const [screen, setScreen] = useState(0)
  const next = () => (screen === 3 ? onDone() : setScreen(screen + 1))
  const Part = [Meet, Like, NumberScreen, HomeScreen][screen]
  return (
    <>
      <ol className="dots" aria-hidden="true">{[0, 1, 2, 3].map((i) => <li key={i} className={i <= screen ? 'is-on' : ''} />)}</ol>
      <Part key={screen} id={id} met={met} next={next} />
    </>
  )
}
interface PartProps { id: ItemId; met: ItemId[]; next: () => void }

function Meet({ id, next }: PartProps) {
  const { meet } = contentOf(id)!.lesson
  const [found, setFound] = useState(false)
  return (
    <Screen picture={<button type="button" className="scene-button" disabled={found} onClick={() => setFound(true)}><span className="hidden">{meet.tap}</span><Scene name={meet.art} on={found} /></button>}>
      {found ? <><Say as="h1" live lines={meet.found.map((l) => l.text)} /><Next onClick={next} /></> : (
        <><Say as="h1" lines={[meet.ask]} also={[meet.tap]} /><button type="button" className="go go-tap" onClick={() => setFound(true)}>{meet.tap}</button></>
      )}
    </Screen>
  )
}

function Like({ id, next }: PartProps) {
  const { sides, word } = contentOf(id)!.lesson.like
  // Beats: the first side, then the new word if there is one, then the other side.
  const [side, setSide] = useState(0)
  const [seen, setSeen] = useState([true, false])
  const [wordDone, setWordDone] = useState(!word)
  const showWord = side === 0 && !wordDone && seen[1] === false
  const [wordOpen, setWordOpen] = useState(false)
  const pick = (i: number) => { setSide(i); setWordOpen(false); setWordDone(true); setSeen(seen.map((s, j) => s || j === i)) }
  return (
    <Screen picture={<Scene name={wordOpen ? word!.art : sides[side].art} />}>
      {wordOpen ? <Say as="h1" lines={[word!.line.text]} /> : <Say as="h1" live lines={sides[side].lines.map((l) => l.text)} />}
      <div className="switch" role="group">
        {sides.map((s, i) => <button key={s.label} type="button" aria-pressed={side === i && !wordOpen} className={side === i && !wordOpen ? 'is-on' : ''} onClick={() => pick(i)}>{s.label}</button>)}
      </div>
      {showWord && !wordOpen ? <Next onClick={() => { setWordOpen(true); setWordDone(true) }} />
        : !seen[1] ? <Next onClick={() => pick(1)} />
        : <Next onClick={next} />}
    </Screen>
  )
}

function NumberScreen({ id, next }: PartProps) {
  const e = getElement(id)
  const name = nameOf(id)
  const [count, setCount] = useState(0)
  const [done, setDone] = useState(false)
  const t = child.number
  const label = (n: number) => byNumber(n)!.name.toLowerCase()
  const caption = !count ? t.empty : count < e.number ? t.now(count, label(count)) : count === e.number ? t.reached(count, name) : t.tooMany(count, label(count))
  return (
    <Screen picture={<ProtonPad count={count} target={e.number} done={count === e.number} locked={done} onChange={(n) => { setCount(n); if (n === e.number) play('right') }} caption={caption} />}>
      {done ? <><Say as="h1" live lines={[t.atoms(e.number, name), t.so(e.number, name)]} /><Next onClick={next} /></> : (
        <><Say as="h1" lines={[t.protons, t.goal(name)]} />{count === e.number && <Next onClick={() => setDone(true)} />}</>
      )}
    </Screen>
  )
}

function HomeScreen({ id, met, next }: PartProps) {
  const e = getElement(id)
  const c = contentOf(id)!
  const [ready, setReady] = useState(false)
  const [picked, setPicked] = useState(false)
  const [home, setHome] = useState(false)
  if (!ready) {
    return (
      <Screen picture={<div className="well well-tile"><span className="tile tile-huge"><TileFace symbol={e.symbol} number={e.number} name={nameOf(id)} /></span></div>}>
        <Say as="h1" lines={[child.home.short(e.symbol, nameOf(id)), c.lesson.home.shape]} also={clueLines(id)} />
        <Clue id={id} />
        <Next onClick={() => setReady(true)} />
      </Screen>
    )
  }
  const drop = () => { play('place'); setPicked(false); setHome(true) }
  const bench = (
    <div className="bench">
      {home ? <Next onClick={next} /> : (
        <>
          <Draggable className="tile tile-big" picked={picked} onPick={() => setPicked(!picked)} onDrop={drop}>
            <TileFace symbol={e.symbol} number={e.number} name={nameOf(id)} />
          </Draggable>
          <p className="hint">{child.home.tap}</p>
        </>
      )}
    </div>
  )
  return (
    <section className="paper paper-task">
      <div className="task task-place">
        <Say as="h1" live lines={home ? [child.home.lives(e.number)] : [child.home.drag(e.symbol)]} />
        <PeriodicGrid label={child.table.title} tools={bench} startAt={e.symbol} marks={[e.symbol]} tile={(x) => {
          if (x.id === id) return home
            ? <span className="tile landed-home"><TileFace symbol={x.symbol} number={x.number} /></span>
            : <button type="button" data-drop="home" className={`home-cell is-only${picked ? ' is-open' : ''}`} aria-label={child.home.lives(x.number)} onClick={drop} />
          return met.includes(x.id) ? <span className="tile tile-quiet" aria-hidden="true"><TileFace symbol={x.symbol} number={x.number} /></span> : <span className="blank" aria-hidden="true" />
        }} />
      </div>
    </section>
  )
}

/** A big idea: one to three screens, one sentence or two each. */
export function IdeaLesson({ id, onDone }: { id: ItemId; onDone: () => void }) {
  const idea = ideaOf(id)!
  const [screen, setScreen] = useState(0)
  const { art, lines, realName } = idea.screens[screen]
  return (
    <Screen picture={<Scene name={art} key={screen} />}>
      <Say as="h1" live lines={lines.map((l) => l.text)} />
      {realName && <p className="real-name">{realName}</p>}
      <Next onClick={() => (screen + 1 < idea.screens.length ? setScreen(screen + 1) : onDone())} />
    </Screen>
  )
}
