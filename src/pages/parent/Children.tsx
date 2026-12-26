import { useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router'
import { useFamily } from '../../app/context'
import { Picture } from '../../art/icons'
import type { Child } from '../../data/records'
import { parent as t } from '../../text/en'
import { blankChild, ChildForm } from '../../ui/ChildForm'
import { Protected } from './Protected'
import { packNumber, useReport } from './report'

function ChildSettings({ child }: { child: Child }) {
  const { store } = useFamily()
  const report = useReport(child)
  const { autoRead, sounds, newPerDay, tryFirst } = child.settings
  return (
    <article className="plain-card">
      <header><span className={`avatar colour-${child.colour}`}><Picture name={child.picture} /></span><h2>{child.name}</h2>{child.hidden && <span className="tag">{t.hidden}</span>}</header>
      <dl>
        <div><dt>{t.nowOn}</dt><dd>{!report ? t.loading : !report.pack ? t.allPacks : t.pack(packNumber(report.packs, report.pack.id), report.pack.title)}</dd></div>
        <div><dt>{t.newPerDay}</dt><dd>{newPerDay}</dd></div>
        <div><dt>{t.startingPoint}</dt><dd>{tryFirst ? t.tryFirst : t.lessonsFirst}</dd></div>
        <div><dt>{t.phaseName['inside-the-atom']}</dt><dd>{child.settings.phases.includes('inside-the-atom') ? t.on : t.off}</dd></div>
        <div><dt>{t.autoRead}</dt><dd>{autoRead ? t.on : t.off}</dd></div>
        <div><dt>{t.sounds}</dt><dd>{sounds ? t.on : t.off}</dd></div>
      </dl>
      {child.hidden && <p>{t.hiddenHelp}</p>}
      <div className="form-end">
        <Link className="plain" to={`/parent/children/${child.id}`} aria-label={t.editOf(child.name)}>{t.edit}</Link>
        <button type="button" className="plain" aria-label={`${child.hidden ? t.show : t.hide}: ${child.name}`} onClick={() => store.saveChild({ ...child, hidden: !child.hidden })}>{child.hidden ? t.show : t.hide}</button>
        <Link className="plain" to={`/parent/children/${child.id}/delete`} aria-label={t.deleteAction(child.name)}>{t.deleteChild}</Link>
      </div>
    </article>
  )
}

export function ChildrenPage() {
  const { children } = useFamily()
  return (
    <>
      <div className="plain-head"><h1 tabIndex={-1}>{t.children}</h1><Link className="plain-main" to="/parent/children/new">{t.addChild}</Link></div>
      <div className="plain-cards">{children.map((c) => <ChildSettings key={c.id} child={c} />)}</div>
    </>
  )
}

export function EditChildPage() {
  const { store, children } = useFamily()
  const { id } = useParams()
  const go = useNavigate()
  const [start] = useState(() => children.find((c) => c.id === id) ?? blankChild(children))
  const close = () => go('/parent/children')
  return (
    <>
      <h1 tabIndex={-1}>{id === 'new' ? t.addChild : t.editChild}</h1>
      <div className="plain-card"><ChildForm start={start} phases={id !== 'new'} onSave={(c) => { if (id === 'new') store.addChild(c); else store.saveChild(c); close() }} onCancel={close} /></div>
    </>
  )
}

export function DeleteChildPage() {
  const { store, children } = useFamily()
  const { id } = useParams()
  const [child] = useState(() => children.find((c) => c.id === id)) // Kept, because the child leaves the list as soon as deleting starts.
  if (!child) return <Navigate to="/parent/children" replace />
  return <Protected title={t.deleteTitle(child.name)} lines={t.deleteLines(child.name)} action={t.deleteAction(child.name)} done={t.deleted(child.name)} back="/parent/children" run={() => store.deleteChild(child)} />
}
