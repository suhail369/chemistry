import { useState } from 'react'
import { Scene } from '../../art/scenes'
import { Say } from '../../ui/Say'
import { TileFace } from '../../ui/Tile'
import { OptionCards } from '../OptionCards'
import type { TaskType } from '../types'
import { symbolToName, type ChooseData } from './make'

const choose: TaskType<ChooseData> = {
  type: 'choose',
  general: false,
  clue: true,
  make: symbolToName,
  View({ task, results, onAnswer }) {
    const { show, options, answer } = task.data
    const [picked, setPicked] = useState<string | null>(null)
    return (
      <div className="task task-choose">
        <Say as="h1" lines={task.prompt} also={options.flatMap((o) => o.label ?? (o.symbol ? `[${o.symbol}].` : []))} />
        {show && (
          <div className="shown">
            {show.symbol && <span className="tile tile-big"><TileFace symbol={show.symbol} number={show.number} /></span>}
            {show.art && <span className="shown-art"><Scene name={show.art} /></span>}
            {show.label && <span className="shown-label">{show.label}</span>}
          </div>
        )}
        <OptionCards options={options} answer={answer} item={task.item} results={results} picked={picked}
          onPick={(o) => { setPicked(o.id); onAnswer([{ item: task.item, right: o.id === answer, chose: o.id === answer ? null : o.item }]) }} />
      </div>
    )
  },
}
export default choose
