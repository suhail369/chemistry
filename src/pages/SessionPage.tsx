import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { Icon, type IconName } from '../art/icons'
import { Scene, StoryPicture } from '../art/scenes'
import { useFamily, usePlayer } from '../app/context'
import { contentOf, getElement, ideaOf, isCounted, isElement, nameOf } from '../content'
import { now, today } from '../data/clock'
import { SessionRecorder } from '../data/recorder'
import { deviceId } from '../data/store'
import { CHALLENGE_PASS, coreOf, endingFor, learnedOn, openPack, planSession, type Ending } from '../engine/planner'
import { passedPacks } from '../engine/schedule'
import type { ItemId, Step } from '../engine/types'
import { challengeTasks, contextFor, followUp, reviewTask, showTasks } from '../tasks/plan'
import type { Result, Task } from '../tasks/types'
import { child } from '../text/en'
import { ElementLesson, IdeaLesson } from '../ui/Lesson'
import { AtomLesson } from '../ui/AtomLesson'
import { Say } from '../ui/Say'
import { play } from '../ui/sounds'
import { TaskRunner, type QueuedTask } from '../ui/TaskRunner'
import { TileFace } from '../ui/Tile'
import { Steps, TopBar } from '../ui/TopBar'

type Stage = 'remember' | 'learn' | 'show' | 'story' | 'challenge' | 'end' | 'nothing'

export function SessionPage() {
  const { store } = useFamily()
  const player = usePlayer()
  const childId = player.child.id
  const { packs } = player
  const go = useNavigate()

  const [pack] = useState(() => openPack(packs, player.passed)) // Fixed for this session, even after it is passed.
  const recorder = useRef<SessionRecorder>(null)
  recorder.current ??= new SessionRecorder({
    phase: pack?.phase ?? packs.at(-1)!.phase, kind: 'play', deviceId: deviceId(), now, others: player.latest,
    save: (session, changed) => store.saveSession(childId, session, changed),
  })
  const rec = recorder.current

  const [plan] = useState(() => planSession({
    today: today(), progress: player.progress, sessions: player.sessions, packs, passed: player.passed, ...player.child.settings,
  }))
  const trying = !!plan.tryPack
  const ending = (): Ending => endingFor(plan, pack, rec.progress(), today())
  const [stage, setStage] = useState<Stage>(() => (plan.remember.length ? 'remember' : plan.learn.length ? 'learn' : ['challenge', 'try'].includes(ending()) ? 'story' : 'nothing'))
  const [lesson, setLesson] = useState(0)
  const [tasks, setTasks] = useState<QueuedTask[]>(() => (stage === 'remember' ? makeReview() : []))
  const [missed, setMissed] = useState<ItemId[]>([])
  const [touched, setTouched] = useState<ItemId[]>([])
  const challenge = useRef({ done: 0, right: 0 }) // First answers only. Repeats never count.
  const [outcome, setOutcome] = useState<'none' | 'passed' | 'again' | 'tried'>('none')
  const [longTerm, setLongTerm] = useState<ItemId[]>([])

  useEffect(() => {
    const active = () => rec.touch()
    window.addEventListener('pointerdown', active)
    window.addEventListener('keydown', active)
    return () => {
      window.removeEventListener('pointerdown', active)
      window.removeEventListener('keydown', active)
      rec.leave()
    }
  }, [rec])

  function context(extra: ItemId[] = []) {
    return contextFor(rec.progress(), today(), Math.random, extra)
  }

  function makeReview(): QueuedTask[] {
    const progress = rec.progress()
    const ctx = context()
    return plan.remember.flatMap((id) => {
      const extra = followUp(id, progress[id].box, ctx)
      return [{ task: reviewTask(id, progress, ctx), step: 'remember' as Step }, ...(extra ? [{ task: extra, step: 'practice' as Step }] : [])]
    })
  }
  function startEnding() {
    const kind = ending()
    if (kind === 'challenge' || kind === 'try') return setStage('story')
    if (kind === 'none') return finish()
    const learnedToday = learnedOn(rec.all(), today())
    const items = plan.learn.length ? learnedToday : plan.remember
    setTasks(showTasks(items, rec.progress(), context()).map((task) => ({ task, step: 'show' })))
    setStage('show')
  }
  function finish(passed = false) {
    rec.finish()
    if (passed && openPack(packs, passedPacks(rec.all()))) play('opened')
    else if (passed || touched.some((i) => isCounted(i) && !missed.includes(i))) play('earned')
    setStage('end')
  }

  const onAnswer = (task: Task, step: Step, results: Result[]) => {
    const before = rec.progress()
    rec.answered(results, task.type, step)
    if (step === 'practice') return
    const after = rec.progress()
    setTouched((t) => [...new Set([...t, ...results.map((r) => r.item)])])
    setMissed((m) => [...new Set([...m, ...results.filter((r) => !r.right).map((r) => r.item)])])
    setLongTerm((l) => [...l, ...results.map((r) => r.item).filter((i) => isCounted(i) && after[i]?.longTerm && !before[i]?.longTerm)])
    if (step === 'try') {
      const c = challenge.current
      c.done++
      if (results.every((r) => r.right)) c.right++
      if (c.done < tasks.length) return
      const wrong = [...missed, ...results.filter((r) => !r.right).map((r) => r.item)]
      const known = coreOf(pack!).filter((id) => !wrong.includes(id))
      const passed = known.length === coreOf(pack!).length
      rec.tried(known, { pack: pack!.id, right: c.right, total: c.done, passed })
      // The first pack with something new in it is the starting point. From here on, lessons come first.
      if (!passed) store.saveChild({ ...player.child, settings: { ...player.child.settings, tryFirst: false } })
    }
    if (step === 'challenge') {
      const c = challenge.current
      c.done++
      if (results.every((r) => r.right)) c.right++
      // Saved with the last first answer, so leaving during the repeats cannot lose it.
      if (c.done === tasks.length) rec.challenge({ pack: pack!.id, right: c.right, total: c.done, passed: c.right >= CHALLENGE_PASS })
    }
  }

  /** After the last pack this child can reach. */
  const allMet = () => {
    const met = Object.keys(rec.progress()).filter(isCounted), ideas = met.filter((i) => !isElement(i)).length
    return pack?.phase === 'periodic-table' ? child.end.met(met.length - ideas) : child.atom.knows(ideas)
  }
  const more = packs.some((p) => p.phase !== 'periodic-table')
  const explore = { to: more ? '/explore' : '/periodic-table', children: more ? child.atom.explore : child.explore }

  const inChallenge = stage === 'story' || stage === 'challenge' || outcome !== 'none'
  const steps: IconName[] = inChallenge ? [...(plan.remember.length ? ['remember' as const] : []), 'challenge']
    : [...(plan.remember.length ? ['remember' as const] : []), ...(plan.learn.length ? ['learn' as const] : []), 'show']
  const at = stage === 'end' ? steps.length : steps.indexOf((stage === 'story' ? 'challenge' : stage) as IconName)
  const story = pack?.story

  return (
    <div className="page page-session">
      <TopBar middle={stage !== 'nothing' && <Steps steps={steps} now={at} challenge={story?.name} />} />
      <main className="stage">
        {stage === 'remember' && <TaskRunner key="remember" tasks={tasks} onAnswer={onAnswer} onDone={() => (plan.learn.length ? setStage('learn') : startEnding())} />}

        {stage === 'learn' && (() => {
          const id = plan.learn[lesson]
          const done = () => {
            rec.learned(id)
            if (lesson + 1 < plan.learn.length) setLesson(lesson + 1)
            else startEnding()
          }
          return contentOf(id)
            ? <ElementLesson key={id} id={id} met={Object.keys(rec.progress()).filter(isElement)} onDone={done} />
            : ideaOf(id)!.atom ? <AtomLesson key={id} id={id} onDone={done} />
            : <IdeaLesson key={id} id={id} onDone={done} />
        })()}

        {stage === 'show' && <TaskRunner key="show" tasks={tasks} onAnswer={onAnswer} onDone={() => finish()} />}

        {stage === 'story' && story && (
          <section className="paper paper-story">
            <StoryPicture name={story.art} ready={0} />
            <Say as="h1" lines={trying ? [child.try.title, child.try.how] : story.opening} />
            <button type="button" className="go" onClick={() => {
              challenge.current = { done: 0, right: 0 }
              setMissed([]); setTouched([])
              const all = challengeTasks(pack!, context(trying ? coreOf(pack!) : []))
              setTasks(all.map((task) => ({ task, step: trying ? 'try' : 'challenge' })))
              setStage('challenge')
            }}>{child.letsGo}<Icon name="next" /></button>
          </section>
        )}

        {stage === 'challenge' && (
          <TaskRunner key="challenge" tasks={tasks} onAnswer={onAnswer} side={(done) => <StoryPicture name={story!.art} ready={done} />} onDone={() => {
            const passed = trying ? passedPacks(rec.all()).includes(pack!.id) : challenge.current.right >= CHALLENGE_PASS
            setOutcome(passed ? 'passed' : trying ? 'tried' : 'again')
            finish(passed)
          }} />
        )}

        {stage === 'end' && (
          <section className="paper paper-end">
            {outcome === 'tried' && (
              <>
                <Say as="h1" lines={[child.try.done]} />
                <TileRow title={child.end.know} ids={coreOf(pack!).filter((i) => !missed.includes(i))} />
                <TileRow title={child.try.rest} ids={coreOf(pack!).filter((i) => missed.includes(i))} />
              </>
            )}
            {(outcome === 'passed' || outcome === 'again') && story && (
              <>
                <StoryPicture name={story.art} ready={outcome === 'passed' ? 8 : 5} />
                <Say as="h1" lines={outcome === 'again' ? story.again : [story.passed, openPack(packs, passedPacks(rec.all())) ? child.end.newPack : allMet()]} />
              </>
            )}
            {longTerm.map((id) => <Say key={id} lines={[child.end.longTime(nameOf(id))]} auto={false} />)}
            {outcome === 'none' && <TileRow title={child.end.know} ids={touched.filter((i) => isCounted(i) && !missed.includes(i))} />}
            {outcome !== 'tried' && <TileRow title={child.end.tomorrow} ids={missed.filter(isCounted)} />}
            <div className="row">
              <button type="button" className="go" onClick={() => go('/home')}>{child.done}</button>
              <Link className="go go-plain" {...explore} />
            </div>
          </section>
        )}

        {stage === 'nothing' && (
          <section className="paper paper-end">
            <Say as="h1" lines={[child.end.nothingLeft, child.end.seeYou]} />
            <div className="row"><Link className="go" {...explore} /></div>
          </section>
        )}
      </main>
    </div>
  )
}

function TileRow({ title, ids }: { title: string; ids: ItemId[] }) {
  if (!ids.length) return null
  return (
    <div className="tile-row">
      <Say lines={[title]} auto={false} />
      <div className="bench-row">{ids.map((id) => { const idea = ideaOf(id)?.atom; if (idea) return <span key={id} className="idea-chip"><Scene name={idea.lesson.rule.art} />{nameOf(id)}</span>; const e = getElement(id); return <span key={id} className="tile tile-mid"><TileFace symbol={e.symbol} number={e.number} name={nameOf(id)} /></span> })}</div>
    </div>
  )
}
