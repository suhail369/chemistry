import { useState } from 'react'
import { AtomParts, Bit } from '../../art/atoms'
import { Frame } from '../../art/frame'
import { Icon } from '../../art/icons'
import type { Part } from '../../content/types'
import { child } from '../../text/en'
import { OrderCard } from '../../ui/OrderCard'
import { Say } from '../../ui/Say'
import type { MistakeData } from '../atom'
import type { TaskType } from '../types'

/** A finished atom with one part out by one. The child compares it with its card. */
const mistake: TaskType<MistakeData> = {
  type: 'mistake',
  general: false,
  clue: true,
  make: () => null, // Made from a pack's own questions, in atom.ts.
  View({ task, results, onAnswer }) {
    const { card, shows, counts, answer } = task.data
    const [picked, setPicked] = useState<Part | null>(null)
    const parts = [...shows] as Part[]
    return (
      <div className="task task-mistake">
        <Say as="h1" lines={task.prompt} also={parts.map((p) => `${child.atom.count(p, counts[p])}.`)} />
        <div className="order">
          <OrderCard card={card} />
          <div className="well atom-well"><Frame sky="#0a3832" on><AtomParts p={counts.p} n={counts.n} e={shows.includes('e') ? counts.e : 0} /></Frame></div>
        </div>
        <div className={`cards cards-${parts.length}`} role="group">
          {parts.map((p) => (
            <button key={p} type="button" disabled={!!results} className={`card-option part-option${!results ? '' : p === answer ? ' is-right' : p === picked ? ' is-picked-wrong' : ' is-faded'}`}
              onClick={() => { setPicked(p); onAnswer([{ item: task.item, right: p === answer, chose: null }]) }}>
              <svg viewBox="0 0 24 24" className="part-dot" aria-hidden="true"><Bit kind={p} x={12} y={12} r={10} /></svg>
              <span className="card-label">{child.atom.count(p, counts[p])}</span>
              {results && p === answer && <span className="tick"><Icon name="check" /></span>}
            </button>
          ))}
        </div>
      </div>
    )
  },
}
export default mistake
