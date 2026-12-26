import { useState } from 'react'
import { child } from '../../text/en'
import { AtomPad } from '../../ui/AtomPad'
import { OrderCard } from '../../ui/OrderCard'
import { Say } from '../../ui/Say'
import { isRight, type OrderData } from '../atom'
import type { TaskType } from '../types'

const EXTRA = 2

/** Read the card, then build that atom. */
const order: TaskType<OrderData> = {
  type: 'order',
  general: false,
  clue: true,
  make: () => null, // Made from a pack's own questions, in atom.ts.
  View({ task, results, onAnswer }) {
    const { card, shows, change, start, target, anyNeutrons } = task.data
    const [counts, setCounts] = useState(start)
    const missed = !!results && !results[0].right
    const most = { p: Math.max(start.p, target.p) + EXTRA, n: Math.max(start.n, target.n) + EXTRA, e: Math.max(start.e, target.e) + EXTRA }
    return (
      <div className="task task-order">
        <Say as="h1" lines={task.prompt} />
        <div className="order">
          <OrderCard card={card} />
          <AtomPad counts={missed ? (anyNeutrons ? { ...target, n: counts.n } : target) : counts} shows={shows} change={change} most={most} locked={!!results} onChange={setCounts} />
        </div>
        {!results && <button type="button" className="go" disabled={change.every((c) => counts[c] === start[c])} onClick={() => onAnswer([{ item: task.item, right: isRight(counts, { target, shows, anyNeutrons }), chose: null }])}>{child.check}</button>}
      </div>
    )
  },
}
export default order
