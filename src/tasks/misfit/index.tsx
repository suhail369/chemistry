import { useState } from 'react'
import { shellArt } from '../../art/shells'
import { Icon } from '../../art/icons'
import { child } from '../../text/en'
import { OrderCard } from '../../ui/OrderCard'
import { Say } from '../../ui/Say'
import type { MisfitData } from '../atom'
import type { TaskType } from '../types'

/** A finished atom with one shell out by one. */
const misfit: TaskType<MisfitData> = {
  type: 'misfit',
  general: false,
  clue: true,
  make: () => null, // Made from a pack's own questions, in atom.ts.
  View({ task, results, onAnswer }) {
    const { card, counts, answer } = task.data
    const [picked, setPicked] = useState(0)
    const label = (i: number) => child.atom.shellHas(i + 1, counts[i])
    return (
      <div className="task task-misfit">
        <Say as="h1" lines={task.prompt} also={counts.map((_, i) => `${label(i)}.`)} />
        <div className="order">
          <OrderCard card={card} />
          <div className="well atom-well">{shellArt(`shells:${counts.join(',')}`)}</div>
        </div>
        <div className={`cards cards-${counts.length}`} role="group">
          {counts.map((_, i) => (
            <button key={i} type="button" disabled={!!results} className={`card-option shell-option${!results ? '' : i + 1 === answer ? ' is-right' : i + 1 === picked ? ' is-picked-wrong' : ' is-faded'}`}
              onClick={() => { setPicked(i + 1); onAnswer([{ item: task.item, right: i + 1 === answer, chose: null }]) }}>
              <span className="card-label">{label(i)}</span>
              {results && i + 1 === answer && <span className="tick"><Icon name="check" /></span>}
            </button>
          ))}
        </div>
      </div>
    )
  },
}
export default misfit
