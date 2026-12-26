import { useEffect, useRef, useState } from 'react'
import { Navigate, useParams } from 'react-router'
import { useFamily } from '../../app/context'
import { Picture, Specimen } from '../../art/icons'
import { contentOf, ELEMENTS, getElement, isElement, nameOf } from '../../content'
import type { PackContent } from '../../content/types'
import type { Child } from '../../data/records'
import { challengeReady, coreOf } from '../../engine/planner'
import { activity, ENOUGH_ANSWERS, GOAL, needsHelp, type Played, type sticking } from '../../engine/report'
import { stageOf } from '../../engine/schedule'
import type { ItemId } from '../../engine/types'
import { parent as t } from '../../text/en'
import { nextSentence, packNumber, tipOf, useReport } from './report'

const FIRST_SHOWN = 8
const STAGE = { new: t.notMet, learning: t.learning, strong: t.strong, longTerm: t.longTerm }
const names = (ids: ItemId[]) => t.list(ids.map(nameOf))
const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

export function ChildReportPage() {
  const { children } = useFamily()
  const { id } = useParams()
  const child = children.find((c) => c.id === id)
  return child ? <ChildReport key={child.id} child={child} /> : <Navigate to="/parent" replace />
}

function ChildReport({ child }: { child: Child }) {
  const report = useReport(child)
  const [chosen, setChosen] = useState<string | null>(null)
  const phase = report && (report.phases.find((p) => p.id === chosen) ?? report.now)
  const elements = phase?.id === 'periodic-table'
  return (
    <>
      <h1 tabIndex={-1} className="with-avatar"><span className={`avatar colour-${child.colour}`}><Picture name={child.picture} /></span>{child.name}</h1>
      {!report || !phase ? <p>{t.loading}</p> : (
        <>
          <p className="next-step"><strong>{t.next}:</strong> {nextSentence(child, report.overview.next)}</p>
          {report.phases.length > 1 && (
            <div className="choices phase-tabs" role="group" aria-label={t.whichPhase}>
              {report.phases.map((p) => <button key={p.id} type="button" className="pick-words" aria-pressed={p === phase} onClick={() => setChosen(p.id)}>{t.phaseName[p.id]}</button>)}
            </div>
          )}
          <Sticking {...phase.sticking} elements={elements} />
          <Progress child={child} report={report} phase={phase} />
          <Help hard={needsHelp(phase.packs, report.progress)} elements={elements} />
          <AskAloud packs={phase.packs} known={report.progress} />
          <Activity packs={report.packs} played={activity(report.sessions, report.packs)} />
        </>
      )}
    </>
  )
}

/** Kept well apart from same-day results, which always look better. */
function Sticking({ right, total, enough, share, elements }: ReturnType<typeof sticking> & { elements: boolean }) {
  return (
    <section className="plain-card">
      <h2>{t.sticking}</h2>
      <p className="big-answer">{enough ? t.share(Math.round(share * 100)) : t.notEnough}</p>
      {enough && <p>{share >= GOAL ? (elements ? t.sticks : t.sticksIdeas) : t.slips}</p>}
      <p>{enough ? t.ofAnswers(right, total, GOAL * 100) : t.soFar(total, ENOUGH_ANSWERS)} {elements ? t.stickingHelp : t.stickingIdeas}</p>
    </section>
  )
}

type Report = NonNullable<ReturnType<typeof useReport>>
function Progress({ child, report, phase }: { child: Child; report: Report; phase: Report['now'] }) {
  const { progress, passed, day } = report
  const { packs, stages } = phase
  const left = packs.flatMap(coreOf).length - stages.learning - stages.strong - stages.longTerm
  return (
    <section className="plain-card">
      <h2>{t.progress}</h2>
      {phase.id !== 'periodic-table' ? <p>{t.counts(stages, left)}</p> : <div className="tray-table" role="img" aria-label={t.tableOf(child.name, t.counts(stages, left))}>
        {ELEMENTS.map((e) => {
          const stage = stageOf(progress[e.id])
          return <span key={e.symbol} className={`is-${stage}${contentOf(e.id) ? ' is-starter' : ''}`} style={{ gridRow: e.row, gridColumn: e.col }}>{stage !== 'new' && <Specimen stage={stage} />}<b>{e.symbol}</b></span>
        })}
      </div>}
      <ul className="tray-key" aria-hidden="true">{(['new', 'learning', 'strong', 'longTerm'] as const).map((s) => <li key={s}><Specimen stage={s} />{STAGE[s]}</li>)}{phase.id === 'periodic-table' && <li><i />{t.notInPacks}</li>}</ul>
      <ol className="packs">
        {packs.map((p) => {
          const met = coreOf(p).filter((id) => progress[id]).length
          const state = passed.includes(p.id) ? t.packDone : challengeReady(p, progress, day) ? t.packReady : met ? t.packMet(met, coreOf(p).length) : t.packNew
          return (
            <li key={p.id}>
              <h3>{t.pack(packNumber(packs, p.id), p.title)}<span>{state}</span></h3>
              <ul>{coreOf(p).map((id) => { const stage = stageOf(progress[id]); return <li key={id}><Specimen stage={stage} /><span>{capital(nameOf(id))}{isElement(id) && <> <b>{getElement(id).symbol}</b></>}<span className="hidden">: {STAGE[stage]}</span></span></li> })}</ul>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

function Help({ hard, elements }: { hard: ReturnType<typeof needsHelp>; elements: boolean }) {
  return (
    <section className="plain-card">
      <h2>{t.help}</h2>
      {!hard.length && <p>{elements ? t.helpNone : t.helpNoneIdeas}</p>}
      {hard.length > 0 && <ul className="lines">{hard.map(({ item, times }) => <li key={item}><h3>{capital(nameOf(item))}<span>{t.missedTimes(times)}</span></h3><p>{tipOf(item)}</p></li>)}</ul>}
    </section>
  )
}

function AskAloud({ packs, known }: { packs: PackContent[]; known: Record<ItemId, unknown> }) {
  const ideas = packs.flatMap((p) => p.ideas).filter((i) => known[i.id])
  return (
    <section className="plain-card">
      <h2>{t.askAloud}</h2>
      <p>{ideas.length ? t.askAloudHelp : t.askAloudNone}</p>
      {ideas.length > 0 && <ul className="lines">{ideas.map((i) => <li key={i.id}><h3>{i.askAloud.question}</h3><p>{t.listenFor} {i.askAloud.listenFor}</p></li>)}</ul>}
    </section>
  )
}

function Activity({ packs, played }: { packs: PackContent[]; played: Played[] }) {
  const [all, setAll] = useState(false)
  const list = useRef<HTMLUListElement>(null)
  // The button goes away, so the keyboard moves to the first session it added.
  useEffect(() => { if (all) (list.current?.children[FIRST_SHOWN] as HTMLElement | undefined)?.focus() }, [all])
  const number = (pack: string) => packNumber(packs, pack)
  return (
    <section className="plain-card">
      <h2>{t.activity}</h2>
      <p>{played.length ? t.activityHelp : t.activityNone}</p>
      {played.length > 0 && (
        <ul className="lines" ref={list}>
          {(all ? played : played.slice(0, FIRST_SHOWN)).map((s) => (
            <li key={s.id} tabIndex={-1}>
              <h3>{t.date(s.day)}<span>{t.minutes(s.minutes)}</span>{!s.completed && <span className="unfinished">{t.unfinished}</span>}</h3>
              {s.learned.length > 0 && <p>{t.learned(names(s.learned))}</p>}
              {s.tried && s.challenge && <p>{t.tried(number(s.challenge.pack))}</p>}
              {s.knew.length > 0 && <p>{t.knew(names(s.knew))}</p>}
              {s.challenge && !s.tried && <p>{t.challengeDone(number(s.challenge.pack), s.challenge.passed)}</p>}
              {s.total > 0 && <p>{t.firstTry(s.right, s.total)}</p>}
            </li>
          ))}
        </ul>
      )}
      {!all && played.length > FIRST_SHOWN && <button type="button" className="plain" onClick={() => setAll(true)}>{t.showAll(played.length)}</button>}
    </section>
  )
}
