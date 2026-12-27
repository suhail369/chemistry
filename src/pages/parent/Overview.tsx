import { useState } from 'react'
import { Link } from 'react-router'
import { useFamily } from '../../app/context'
import { Picture } from '../../art/icons'
import { setTestDays, testDays, today } from '../../data/clock'
import type { Child } from '../../data/records'
import { daysBetween, type Day } from '../../engine/calendar'
import { parent as t } from '../../text/en'
import { nextSentence, useReport } from './report'

const ago = (day: Day | null) => {
  if (!day) return t.never
  const n = daysBetween(day, today())
  return n <= 0 ? t.today : n === 1 ? t.yesterday : t.daysAgo(n)
}

function ChildCard({ child }: { child: Child }) {
  const report = useReport(child)
  const o = report?.overview
  return (
    <article className="plain-card">
      <header><span className={`avatar colour-${child.colour}`}><Picture name={child.picture} /></span><h2>{child.name}</h2></header>
      {!report || !o ? <p>{t.loading}</p> : (
        <>
          {report.phases.length > 1 && <p><strong>{t.phaseName[report.now.id]}</strong></p>}
          <dl>
            <div><dt>{t.lastPlayed}</dt><dd>{ago(o.lastPlayed)}</dd></div>
            <div><dt>{t.thisWeek}</dt><dd>{o.sessionsThisWeek}</dd></div>
            <div><dt>{t.learning}</dt><dd>{report.now.stages.learning}</dd></div>
            <div><dt>{t.strong}</dt><dd>{report.now.stages.strong}</dd></div>
            <div><dt>{t.longTerm}</dt><dd>{report.now.stages.longTerm}</dd></div>
          </dl>
          <p className="next-step"><strong>{t.next}:</strong> {nextSentence(child, o.next)}</p>
          {report.ready && <p className="next-step">{t.phaseReady(child.name, t.phaseName[report.ready])} <Link className="plain-link" to={`/parent/children/${child.id}`}>{t.openIt}</Link></p>}
        </>
      )}
      <Link className="plain" to={`/parent/child/${child.id}`} aria-label={t.detailsOf(child.name)}>{t.details}</Link>
    </article>
  )
}

export function OverviewPage() {
  const { store, children } = useFamily()
  const [day, setDay] = useState(today())
  const jump = (days: number) => {
    setTestDays(days)
    setDay(today())
    void store.tidy().catch(() => {}) // A reset on a pretend day must not hide what is played on an earlier one.
  }
  const shown = children.filter((c) => !c.hidden), hidden = children.length - shown.length
  const inSafari = matchMedia('(pointer: coarse)').matches && !matchMedia('(display-mode: standalone)').matches
  return (
    <>
      <h1 tabIndex={-1}>{t.overview}</h1>
      {/* In the order they were added. Children are never ranked. */}
      <div className="plain-cards" key={day}>{shown.map((c) => <ChildCard key={c.id} child={c} />)}</div>
      {hidden > 0 && <p>{t.someHidden(hidden)}</p>}
      {inSafari && !__DEMO__ && <p className="plain-card">{t.homeScreen}</p>}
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
