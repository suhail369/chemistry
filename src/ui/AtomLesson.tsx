import { useState } from 'react'
import { Scene } from '../art/scenes'
import { bySymbol, ideaOf } from '../content'
import type { AtomLesson as Content } from '../content/types'
import { atomOf, isRight, shellsOf, startOf, type Counts } from '../tasks/atom'
import { OptionCards } from '../tasks/OptionCards'
import { child } from '../text/en'
import type { ItemId } from '../engine/types'
import { AtomPad } from './AtomPad'
import { Clue, clueLines } from './Clue'
import { Next, Screen } from './Lesson'
import { Say } from './Say'
import { ShellPad, useShells } from './ShellPad'
import { play } from './sounds'

const t = child.atom

/** Three short screens: look, try it, the rule. */
export function AtomLesson({ id, onDone }: { id: ItemId; onDone: () => void }) {
  const { lesson } = ideaOf(id)!.atom!
  const [screen, setScreen] = useState(0)
  return (
    <>
      <ol className="dots" aria-hidden="true">{[0, 1, 2].map((i) => <li key={i} className={i <= screen ? 'is-on' : ''} />)}</ol>
      {screen === 0 && <Look frames={lesson.look} next={() => setScreen(1)} />}
      {screen === 1 && (lesson.try.kind === 'pick' ? <Pick content={lesson.try} id={id} next={() => setScreen(2)} /> : lesson.try.kind === 'fill' ? <Fill content={lesson.try} next={() => setScreen(2)} /> : <Build content={lesson.try} next={() => setScreen(2)} />)}
      {screen === 2 && (
        <Screen picture={<Scene name={lesson.rule.art} />}>
          <Say as="h1" lines={lesson.rule.lines.map((l) => l.text)} also={clueLines(id)} />
          <Clue id={id} />
          <Next onClick={onDone} />
        </Screen>
      )}
    </>
  )
}

function Look({ frames, next }: { frames: Content['look']; next: () => void }) {
  const [at, setAt] = useState(0)
  const { art, lines, tap } = frames[at]
  const go = () => { play('place'); setAt(at + 1) }
  return (
    <Screen picture={<><button type="button" className="scene-button" disabled={!tap} onClick={go}><span className="hidden">{tap ?? child.done}</span><Scene name={art} /></button>{/^(atom|core|shells|outer|space)/.test(art) && <p className="map-note">{t.map}</p>}</>}>
      <Say as="h1" live lines={lines.map((l) => l.text)} also={tap ? [tap] : []} />
      {tap ? <button type="button" className="go go-tap" onClick={go}>{tap}</button> : <Next onClick={next} />}
    </Screen>
  )
}

function Pick({ content, id, next }: { content: Extract<Content['try'], { kind: 'pick' }>; id: ItemId; next: () => void }) {
  const [said, setSaid] = useState<'ask' | 'wrong' | 'right'>('ask')
  // The right one is never always first.
  const [options] = useState(() => { const all = content.choices.map((c, i) => ({ id: String(i), item: null, ...c })); return [all[1], all[0], ...all.slice(2)] })
  return (
    <section className="paper paper-try">
      <Say as="h1" live lines={said === 'ask' ? [content.ask] : said === 'wrong' ? [content.wrong.text] : content.right.map((l) => l.text)} />
      <OptionCards options={options} answer="0" item={id} picked="0" results={said === 'right' ? [{ item: id, right: true, chose: null }] : null}
        onPick={(o) => { const right = o.id === '0'; if (right) play('right'); setSaid(right ? 'right' : 'wrong') }} />
      {said === 'right' && <Next onClick={next} />}
    </section>
  )
}

function Build({ content, next }: { content: Extract<Content['try'], { kind: 'build' }>; next: () => void }) {
  const target = atomOf(content.atom)
  const [counts, setCounts] = useState<Counts>(() => startOf(content))
  const done = isRight(counts, { target, shows: content.shows, anyNeutrons: content.anyNeutrons })
  const over = content.change.find((part) => counts[part] > target[part] && !(part === 'n' && content.anyNeutrons))
  const caption = over ? t.tooMany(over, counts[over]) : content.scale && !done ? t.uneven(counts.p, counts.e) : ''
  const most = { p: target.p + 2, n: target.n + 2, e: target.e + 2 }
  return (
    <Screen picture={<AtomPad counts={counts} shows={content.shows} change={content.change} most={most} locked={done} scale={content.scale} caption={caption} onChange={(c) => {
      setCounts(c)
      if (isRight(c, { target, shows: content.shows, anyNeutrons: content.anyNeutrons })) play('right')
    }} />}>
      <Say as="h1" live lines={done ? content.done.map((l) => l.text) : [content.ask]} />
      {done && <Next onClick={next} />}
    </Screen>
  )
}

/** The same map as the task, but nothing is counted: an electron that slides back just tries again. */
function Fill({ content, next }: { content: Extract<Content['try'], { kind: 'fill' }>; next: () => void }) {
  const target = shellsOf(content.atom)
  const { place, slips: _, ...pad } = useShells(target, content.from)
  const done = pad.left === 0
  return (
    <section className="paper paper-try paper-fill">
      <Say as="h1" live lines={done ? content.done.map((l) => l.text) : [content.ask]} />
      <ShellPad number={bySymbol(content.atom)!.number} {...pad} onPlace={(shell) => { if (place(shell).done) play('right') }} />
      {done && <Next onClick={next} />}
    </section>
  )
}
