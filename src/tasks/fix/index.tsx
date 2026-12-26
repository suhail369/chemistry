import { useState } from 'react'
import { Scene } from '../../art/scenes'
import { Say } from '../../ui/Say'
import { OptionCards } from '../OptionCards'
import type { TaskType } from '../types'
import { make, type FixData } from './make'

const fix: TaskType<FixData> = {
  type: 'fix',
  general: true,
  make,
  View({ task, results, onAnswer }) {
    const { art, options, answer } = task.data
    const [picked, setPicked] = useState<string | null>(null)
    return (
      <div className="task task-fix">
        <Say as="h1" lines={task.prompt} also={options.map((o) => `${o.label}.`)} />
        <div className="shown"><span className="shown-art shown-art-wide"><Scene name={art} on={!!results} /></span></div>
        <OptionCards options={options} answer={answer} item={task.item} results={results} picked={picked}
          onPick={(o) => { setPicked(o.id); onAnswer([{ item: task.item, right: o.id === answer, chose: o.id === answer ? null : o.item }]) }} />
      </div>
    )
  },
}
export default fix
