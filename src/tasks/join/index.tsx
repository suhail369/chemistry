import { useState } from 'react'
import { Scene } from '../../art/scenes'
import { child } from '../../text/en'
import { Draggable } from '../../ui/Draggable'
import { Say } from '../../ui/Say'
import { play } from '../../ui/sounds'
import { TileFace } from '../../ui/Tile'
import type { TaskType } from '../types'
import { resultsOf, type JoinData } from './make'

const join: TaskType<JoinData> = {
  type: 'join',
  general: false,
  make: () => null, // Joining needs two items that go together, so plan.ts builds it with makeJoin.
  View({ task, results, onAnswer }) {
    const { art, parts, tiles } = task.data
    const [picked, setPicked] = useState<string | null>(null)
    const [chosen, setChosen] = useState<string[]>([])
    // Once answered, the bowl shows the two that really join.
    const inBowl = (results ? parts : chosen).map((item) => tiles.find((t) => t.item === item)!)

    const drop = (item: string | null) => {
      if (!item || results || chosen.includes(item)) return
      const next = [...chosen, item]
      setChosen(next)
      setPicked(null)
      const result = next.length === parts.length ? resultsOf(parts, next) : null
      if (!result || result.every((r) => r.right)) play('place')
      if (result) onAnswer(result)
    }
    return (
      <div className="task task-join">
        <Say as="h1" lines={task.prompt} also={tiles.map((t) => `${t.name}.`)} />
        <div className="join">
          <div className="join-tiles">
            {tiles.map((t) => inBowl.includes(t) ? <span key={t.item} className="tile tile-mid tile-gone" aria-hidden="true" /> : (
              <Draggable key={t.item} className={`tile tile-mid${results ? ' is-faded' : ''}`} disabled={!!results} picked={picked === t.item} onPick={() => setPicked(picked === t.item ? null : t.item)} onDrop={() => drop(t.item)}>
                <TileFace symbol={t.symbol} number={t.number} name={t.name} />
              </Draggable>
            ))}
          </div>
          <button type="button" className={`bowl${picked ? ' is-open' : ''}${results ? ' is-joined' : ''}`} data-drop="bowl" disabled={!!results} onClick={() => drop(picked)}>
            <span className="hidden">{child.task.bowl} </span>
            <Scene name={art} on={!!results} />
            <span className="bowl-tiles">
              {parts.map((p, i) => inBowl[i]
                ? <span key={p} className="tile tile-mid"><TileFace symbol={inBowl[i].symbol} number={inBowl[i].number} name={inBowl[i].name} /></span>
                : <span key={p} className="tile tile-mid tile-gone" />)}
            </span>
          </button>
        </div>
        {!results && <p className="hint">{child.task.joinHint}</p>}
      </div>
    )
  },
}
export default join
