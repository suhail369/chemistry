import { Atom } from '../art/Atom'
import { Icon } from '../art/icons'
import { child } from '../text/en'
import { play } from './sounds'

const EXTRA = 3

/** Add or take away protons. Large atoms get a button for ten, so gold takes 16 taps, not 79. */
export function ProtonPad({ count, target, done, locked, onChange, caption }: {
  count: number; target: number; done: boolean; locked: boolean; onChange: (n: number) => void; caption: string
}) {
  const most = target + EXTRA
  const change = (by: number) => { play('place'); onChange(count + by) }
  return (
    <div className="proton-pad">
      <div className="well"><Atom protons={count} done={done} /></div>
      <p className="proton-caption" aria-live="polite">{caption}</p>
      <div className="proton-keys">
        <button type="button" className="key" disabled={locked || count === 0} onClick={() => change(-1)} aria-label={child.number.remove}><Icon name="minus" /></button>
        <button type="button" className="key key-add" disabled={locked || count >= most} onClick={() => change(1)} aria-label={child.number.add}><Icon name="plus" /></button>
        {target > 10 && <button type="button" className="key key-add" disabled={locked || count + 10 > most} onClick={() => change(10)} aria-label={child.number.addTen}>+10</button>}
      </div>
    </div>
  )
}
