import { Frame } from '../art/frame'
import { AtomParts, atomArt, Bit } from '../art/atoms'
import { shellArt } from '../art/shells'
import { Icon } from '../art/icons'
import type { Part, Shows } from '../content/types'
import { shellsFor } from '../tasks/shells'
import { child } from '../text/en'
import { play } from './sounds'

export type Counts = Record<Part, number>
const t = child.atom

/** An atom with a minus and a plus button for each part that can change. Used in lessons, orders and the workshop. */
export function AtomPad({ counts, shows, change, most, locked = false, scale = false, shells = false, caption, onChange }: {
  counts: Counts; shows: Shows; change: Part[]; most: Counts; locked?: boolean; scale?: boolean; shells?: boolean; caption?: string; onChange: (next: Counts) => void
}) {
  const parts = [...shows] as Part[]
  const step = (part: Part, by: number) => { play('place'); onChange({ ...counts, [part]: counts[part] + by }) }
  return (
    <div className={`atom-pad${scale ? ' atom-pad-scale' : ''}`}>
      <div className="well atom-well">
        {(shells && shellArt(`shells:${shellsFor(counts.e).join()}`)) || <Frame sky="#0a3832" on><AtomParts p={counts.p} n={shows.includes('n') ? counts.n : 0} e={shows.includes('e') ? counts.e : 0} /></Frame>}
        {scale && atomArt(`scale:${counts.p},${counts.e}`)}
      </div>
      {caption !== undefined && <p className="proton-caption" aria-live="polite">{caption}</p>}
      <div className="part-keys">
        {parts.map((part) => (
          <div key={part} className="part-row" role="group" aria-label={t.parts[part]}>
            <span className="part-name"><svg viewBox="0 0 24 24" className="part-dot" aria-hidden="true"><Bit kind={part} x={12} y={12} r={10} /></svg>{t.parts[part]}</span>
            {change.includes(part) && <button type="button" className="key" disabled={locked || counts[part] === 0} onClick={() => step(part, -1)} aria-label={t.takeOne(part)}><Icon name="minus" /></button>}
            <output className="part-count">{counts[part]}</output>
            {change.includes(part) && <button type="button" className={`key key-add key-${part}`} disabled={locked || counts[part] >= most[part]} onClick={() => step(part, 1)} aria-label={t.addOne(part)}><Icon name="plus" /></button>}
          </div>
        ))}
      </div>
    </div>
  )
}
