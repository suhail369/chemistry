import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { confirmPin } from '../../data/pin'
import { parent as t } from '../../text/en'
import { PinPad } from '../../ui/PinPad'

interface Props {
  title: string
  lines: string[]
  action: string
  /** Shown after it worked, on the page it goes back to. */
  done: string
  back: string
  run: () => Promise<void>
  onCancel?: () => void
  /** Restoring takes nothing away, so its button is not red. */
  safe?: boolean
}

/** For the few things that cannot be undone: say what will happen, ask, then ask for the PIN again. */
export function Protected({ title, lines, action, done, back, run, onCancel, safe }: Props) {
  const go = useNavigate()
  const [step, setStep] = useState<'ask' | 'pin' | 'busy' | 'failed'>('ask')
  const latest = useRef({ run, done, back, onCancel })
  latest.current = { run, done, back, onCancel }
  const here = useRef(true)
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => { heading.current?.focus({ preventScroll: true }) }, [step])
  useEffect(() => { here.current = true; return () => { here.current = false } }, [])
  const cancel = () => { if (onCancel) onCancel(); else go(back) }
  const start = useCallback(() => {
    setStep('busy')
    latest.current.run().then(() => {
      if (!here.current) return // They went on to another page. Leave them there.
      const { done: notice, back: to, onCancel: close } = latest.current
      close?.()
      go(to, { state: { notice } })
    }, (e) => { console.error(e); setStep('failed') })
  }, [go])

  if (step === 'pin') return <div className="plain-center"><PinPad title={title} ask={t.pinAgain} check={confirmPin} onOpen={start}><button type="button" className="plain-link" onClick={cancel}>{t.cancel}</button></PinPad></div>
  return (
    <>
      <h1 ref={heading} tabIndex={-1}>{title}</h1>
      <section className="plain-card">
        {step === 'ask' && lines.map((l) => <p key={l}>{l}</p>)}
        <p role="status">{step === 'busy' ? t.working : step === 'failed' ? t.failed : ''}</p>
        {step !== 'busy' && (
          <div className="form-end">
            <button type="button" className={safe ? 'plain-main' : 'plain-main plain-danger'} onClick={() => (__DEMO__ ? start() : setStep('pin'))}>{step === 'failed' ? t.tryAgain : action}</button>
            <button type="button" className="plain" onClick={cancel}>{t.cancel}</button>
          </div>
        )}
      </section>
    </>
  )
}
