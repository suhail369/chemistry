import { useState } from 'react'
import { Bit } from '../art/atoms'
import { BANDS, spread } from '../art/shells'
import { child } from '../text/en'
import { four, nextShell, total } from '../tasks/shells'
import { Draggable } from './Draggable'
import { Say } from './Say'
import { play } from './sounds'

const t = child.atom
// Sizes in hundredths of the well, so the same map fits a phone and a tablet.
const CORE = { w: 8, h: 14 }
const reach = (shell: number) => ({ w: CORE.w + ((50 - CORE.w) * shell) / 4, h: CORE.h + ((100 - CORE.h) * shell) / 4 })

/** What is in each shell, how many are waiting, and what to say when one slides back. */
export function useShells(target: number[], from?: number[]) {
  const [counts, setCounts] = useState(() => four(from))
  const [note, setNote] = useState('')
  const [slips, setSlips] = useState(0)
  const left = total(target) - total(counts)
  /** Returns what is true after this electron, because state changes only on the next drawing. */
  const place = (shell: number) => {
    const next = nextShell(counts)
    if (shell === next) {
      play('place')
      setCounts(counts.map((c, i) => (i === shell - 1 ? c + 1 : c)))
      setNote('')
      return { done: left === 1, slips }
    }
    setNote(shell > next ? t.stillRoom(next) : t.noRoom(shell))
    setSlips(slips + 1)
    return { done: false, slips: slips + 1 }
  }
  return { counts, left, note, slips, place }
}

/** Half an atom with four shells. Drag an electron to a shell, or tap it and then the shell. */
export function ShellPad({ number, counts, left, note, locked = false, onPlace }: {
  number: number; counts: number[]; left: number; note: string; locked?: boolean; onPlace: (shell: number) => void
}) {
  const [picked, setPicked] = useState(false)
  const over = locked || left === 0
  return (
    <div className="shell-pad">
      <div className="shell-source">
        {left > 0
          ? <Draggable className="electron" picked={picked} disabled={over} onPick={() => setPicked(!picked)} onDrop={(shell) => onPlace(Number(shell))}><svg viewBox="0 0 24 24" aria-hidden="true"><Bit kind="e" x={12} y={12} r={10.5} /></svg><span className="hidden">{t.electron}</span></Draggable>
          : <span className="electron electron-gone" />}
        <b className="shell-left">{t.left(left)}</b>
      </div>
      <div className={`well shell-well${picked && !over ? ' is-open' : ''}`}>
        {[4, 3, 2, 1].map((shell) => {
          const { w, h } = reach(shell)
          return (
            <button key={shell} type="button" className="shell" data-drop={shell} disabled={over} aria-label={t.shell(shell, counts[shell - 1])}
              style={{ left: `${50 - w}%`, width: `${w * 2}%`, height: `${h}%`, background: BANDS[shell - 1] }} onClick={() => onPlace(shell)} />
          )
        })}
        <span className="shell-core" style={{ left: `${50 - CORE.w}%`, width: `${CORE.w * 2}%`, height: `${CORE.h}%` }}><span className="hidden">{t.middle(number)}</span><span aria-hidden="true">{number} +</span></span>
        {[1, 2, 3, 4].map((shell) => <span key={shell} className="shell-number" aria-hidden="true" style={{ left: `${50 - (reach(shell).w + reach(shell - 1).w) / 2}%` }}>{shell}</span>)}
        {counts.flatMap((count, i) => spread(count, i + 1).map((a, j) => {
          const inner = reach(i), outer = reach(i + 1), turn = (a * Math.PI) / 180
          return <svg key={`${i}-${j}`} viewBox="0 0 24 24" className="shell-electron" aria-hidden="true" style={{ left: `${50 + ((inner.w + outer.w) / 2) * Math.cos(turn)}%`, top: `${100 - ((inner.h + outer.h) / 2) * Math.sin(turn)}%` }}><Bit kind="e" x={12} y={12} r={10.5} /></svg>
        }))}
      </div>
      <div className="shell-note">{note ? <Say live lines={[note]} /> : <p className="hint">{over ? t.map : t.fillHint}</p>}</div>
    </div>
  )
}
