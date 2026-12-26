import { useState } from 'react'
import { child } from '../../text/en'
import { ProtonPad } from '../../ui/ProtonPad'
import { Say } from '../../ui/Say'
import type { TaskType } from '../types'
import { make, type BuildData } from './make'

const build: TaskType<BuildData> = {
  type: 'build',
  general: true,
  make,
  View({ task, results, onAnswer }) {
    const { target } = task.data
    const [count, setCount] = useState(0)
    const shown = results ? target : count
    return (
      <div className="task task-build">
        <Say as="h1" lines={task.prompt} />
        {/* The atom's name stays hidden until the child checks. */}
        <ProtonPad count={shown} target={target + 2} done={!!results} locked={!!results} onChange={setCount} caption={shown ? child.task.protonCount(shown) : child.number.empty} />
        {!results && <button type="button" className="go" disabled={!count} onClick={() => onAnswer([{ item: task.item, right: count === target, chose: null }])}>{child.check}</button>}
      </div>
    )
  },
}
export default build
