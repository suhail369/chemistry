import { useState } from 'react'
import { Scene } from '../../art/scenes'
import { child } from '../../text/en'
import { Say } from '../../ui/Say'
import { play } from '../../ui/sounds'
import type { TaskType } from '../types'
import { make, type SpellData } from './make'

const spell: TaskType<SpellData> = {
  type: 'spell',
  general: true,
  clue: true,
  make,
  View({ task, results, onAnswer }) {
    const { art, name, tiles, answer } = task.data
    const [chosen, setChosen] = useState<number[]>([])
    const full = chosen.length === answer.length
    const shown = results ? [...answer] : chosen.map((i) => tiles[i])
    return (
      <div className="task task-spell">
        <Say as="h1" lines={task.prompt} />
        <div className="shown">
          <span className="shown-art"><Scene name={art} on={!!results} /></span>
          <div className={`slots${results ? ' is-right' : ''}`}>
            {[...answer].map((_, i) => (
              <button key={i} type="button" className="slot" disabled={!shown[i] || !!results} aria-label={shown[i] ?? name} onClick={() => setChosen(chosen.filter((_, j) => j !== i))}>
                {shown[i] ?? ''}
              </button>
            ))}
          </div>
        </div>
        <div className="letters" role="group">
          {tiles.map((letter, i) => (
            <button key={i} type="button" className="letter" disabled={!!results || full || chosen.includes(i)} aria-label={letter === letter.toUpperCase() ? `big ${letter}` : `small ${letter}`} onClick={() => { play('place'); setChosen([...chosen, i]) }}>
              {letter}
            </button>
          ))}
        </div>
        {!results && (
          <button type="button" className="go" disabled={!full} onClick={() => onAnswer([{ item: task.item, right: chosen.map((i) => tiles[i]).join('') === answer, chose: null }])}>{child.check}</button>
        )}
      </div>
    )
  },
}
export default spell
