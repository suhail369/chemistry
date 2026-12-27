import { useCallback, useRef, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router'
import { useFamily } from '../../app/context'
import { Icon, Picture } from '../../art/icons'
import { contentOf, nameOf, PACKS } from '../../content'
import { fileName, readFile, type ChildFile } from '../../data/child-file'
import { changePin, confirmPin, isEasyPin, lockDevice, type PinResult } from '../../data/pin'
import { localDay } from '../../engine/calendar'
import { coreOf } from '../../engine/planner'
import { parent as t } from '../../text/en'
import { PinPad } from '../../ui/PinPad'
import { saveFile } from '../../ui/save-file'
import { speak, useVoice } from '../../ui/speech'
import { VoicePicker } from '../../ui/VoicePicker'
import { Protected } from './Protected'

export function DataPage() {
  const { store, children } = useFamily()
  const go = useNavigate()
  const voice = useVoice()
  const input = useRef<HTMLInputElement>(null)
  const [file, setFile] = useState<ChildFile | null>(null)
  const [problem, setProblem] = useState('')

  if (file) {
    const { name } = file.child
    return <Protected title={t.restoreTitle(name)} lines={t.restoreLines(name, file.sessions.length, t.date(localDay(new Date(file.savedAt))))} action={t.restoreAction(name)} done={t.restored(name)} back="/parent/data" run={() => store.restoreChild(file)} onCancel={() => setFile(null)} safe />
  }
  return (
    <>
      <h1 tabIndex={-1}>{t.data}</h1>
      <section className="plain-card">
        <h2>{t.copies}</h2>
        <p>{t.copiesHelp}</p>
        <ul className="lines">
          {children.map((c) => (
            <li key={c.id} className="data-row">
              <h3><span className={`avatar colour-${c.colour}`}><Picture name={c.picture} /></span>{c.name}</h3>
              <div className="form-end">
                <button type="button" className="plain" aria-label={t.downloadOf(c.name)} onClick={() => {
                  setProblem('')
                  store.downloadChild(c).then((f) => saveFile(fileName(f), JSON.stringify(f, null, 1))).catch(() => setProblem(t.failed))
                }}>{t.download}</button>
                <Link className="plain" to={`/parent/data/reset/${c.id}`} aria-label={t.resetOf(c.name)}>{t.reset}</Link>
              </div>
            </li>
          ))}
        </ul>
        <p>{t.restoreHelp}</p>
        <button type="button" className="plain" onClick={() => input.current?.click()}>{t.restore}</button>
        <input ref={input} type="file" accept=".json,application/json" hidden onChange={async (e) => {
          const chosen = e.target.files?.[0]
          e.target.value = '' // So the same file can be chosen again.
          if (!chosen) return
          go('/parent/data', { replace: true }) // Takes away the message from last time.
          try { setProblem(''); setFile(readFile(await chosen.text())) } catch { setProblem(t.badFile) }
        }} />
        <p role="status" className="form-error">{problem}</p>
      </section>

      {!__DEMO__ && <>
        <section className="plain-card">
          <h2>{t.pinTitle}</h2>
          <p>{t.pinHelp}</p>
          <Link className="plain" to="/parent/data/pin">{t.pinTitle}</Link>
        </section>

        <section className="plain-card">
          <h2>{t.thisDevice}</h2>
          <p>{t.homeScreen}</p>
          <p>{t.lockHelp}</p>
          <button type="button" className="plain" onClick={() => { void lockDevice().then(() => go('/')) }}><Icon name="lock" />{t.lock}</button>
        </section>
      </>}

      {voice && <VoicePicker />}

      <section className="plain-card">
        <h2>{t.voiceCheck}</h2>
        <p>{voice ? t.voiceHelp : t.noVoice}</p>
        <div className="choices">{PACKS.flatMap(coreOf).filter(contentOf).map((id) => <button key={id} type="button" className="plain" onClick={() => speak([nameOf(id), `[${contentOf(id)!.symbol}]`])}><Icon name="speaker" />{nameOf(id)}</button>)}</div>
      </section>
    </>
  )
}

export function ResetChildPage() {
  const { store, children } = useFamily()
  const { id } = useParams()
  const [child] = useState(() => children.find((c) => c.id === id))
  if (!child) return <Navigate to="/parent/data" replace />
  return <Protected title={t.resetTitle(child.name)} lines={t.resetLines(child.name)} action={t.resetOf(child.name)} done={t.resetDone(child.name)} back="/parent/data" run={() => store.resetChild(child)} />
}

/** The PIN in use, a new one, and the new one again. */
export function ChangePinPage() {
  const go = useNavigate()
  const [step, setStep] = useState<'current' | 'new' | 'repeat'>('current')
  const chosen = useRef('')
  const choose = useCallback(async (pin: string): Promise<PinResult> => {
    if (isEasyPin(pin)) return { ok: false, error: 'easy' }
    chosen.current = pin
    return { ok: true }
  }, [])
  const repeat = useCallback(async (pin: string): Promise<PinResult> => (pin === chosen.current ? changePin(pin) : { ok: false, error: 'different' }), [])
  const onOpen = useCallback(() => {
    if (step === 'repeat') go('/parent/data', { state: { notice: t.pinChanged } })
    else setStep(step === 'current' ? 'new' : 'repeat')
  }, [step, go])
  return (
    <div className="plain-center">
      <PinPad key={step} title={t.pinTitle} ask={t.pinSteps[step]} check={{ current: confirmPin, new: choose, repeat }[step]} onOpen={onOpen}><Link className="plain-link" to="/parent/data">{t.cancel}</Link></PinPad>
    </div>
  )
}
