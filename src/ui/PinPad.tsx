import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { Icon } from '../art/icons'
import { PIN_LENGTH, waitSeconds, type PinResult } from '../data/pin'
import { parent } from '../text/en'

/** Number pad for the family PIN. Typing on a keyboard works too. */
export function PinPad({ title, ask = parent.enterPin, check, onOpen, children }: { title: string; ask?: string; check: (pin: string) => Promise<PinResult>; onOpen?: () => void; children?: React.ReactNode }) {
  const [pin, setPin] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [wait, setWait] = useState(waitSeconds())
  const heading = useRef<HTMLHeadingElement>(null)
  const askId = useId()
  // Read out first, together with what to enter. Digits can be typed from here.
  useEffect(() => { heading.current?.focus({ preventScroll: true }) }, [])

  useEffect(() => {
    if (!wait) return
    const timer = setInterval(() => { const left = waitSeconds(); setWait(left); if (!left) setError('') }, 500)
    return () => clearInterval(timer)
  }, [wait])

  const press = useCallback((digit: string) => {
    if (!busy && !wait) { setError(''); setPin((p) => (p.length < PIN_LENGTH ? p + digit : p)) }
  }, [busy, wait])
  const erase = useCallback(() => setPin((p) => p.slice(0, -1)), [])

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (/^\d$/.test(e.key)) press(e.key)
      else if (e.key === 'Backspace') erase()
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [press, erase])

  useEffect(() => {
    if (pin.length < PIN_LENGTH) return
    let live = true
    setBusy(true)
    void check(pin).then((r) => {
      if (!live) return
      setBusy(false)
      setPin('')
      if (r.ok) return onOpen?.()
      if (r.error === 'wait') setWait(r.seconds ?? waitSeconds())
      else setError(parent.pinErrors[r.error])
    })
    return () => { live = false }
  }, [pin, check, onOpen])

  const message = wait ? parent.pinErrors.wait(wait) : error || (busy ? parent.opening : '')
  return (
    <div className="pin">
      <h1 ref={heading} tabIndex={-1} aria-describedby={askId}>{title}</h1>
      <p id={askId}>{ask}</p>
      <div className="pin-dots" role="img" aria-label={parent.pinDigit(pin.length)}>{Array.from({ length: PIN_LENGTH }, (_, i) => <i key={i} className={i < pin.length ? 'is-on' : ''} />)}</div>
      <p className="pin-message" role="status">{message}</p>
      <div className="pin-keys">
        {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((d) => <button key={d} type="button" disabled={busy || !!wait} onClick={() => press(d)}>{d}</button>)}
        <span />
        <button type="button" disabled={busy || !!wait} onClick={() => press('0')}>0</button>
        <button type="button" disabled={busy} onClick={erase} aria-label={parent.delete}><Icon name="erase" /></button>
      </div>
      {children}
    </div>
  )
}
