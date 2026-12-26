import { Say } from '../../ui/Say'
import { ShellPad, useShells } from '../../ui/ShellPad'
import type { FillData } from '../atom'
import type { TaskType } from '../types'

/** Put the electrons in, nearest the middle first. One that goes to the wrong shell slides back, and the task counts as missed. */
const fill: TaskType<FillData> = {
  type: 'fill',
  general: false,
  clue: true,
  make: () => null, // Made from a pack's own questions, in atom.ts.
  View({ task, results, onAnswer }) {
    const { number, target, from } = task.data
    const { place, ...pad } = useShells(target, from)
    return (
      <div className="task task-fill">
        <Say as="h1" lines={task.prompt} />
        <ShellPad number={number} {...pad} locked={!!results} onPlace={(shell) => {
          const { done, slips } = place(shell)
          if (done) onAnswer([{ item: task.item, right: slips === 0, chose: null }])
        }} />
      </div>
    )
  },
}
export default fill
