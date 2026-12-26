import { useState } from 'react'
import { child } from '../../text/en'
import { Draggable } from '../../ui/Draggable'
import { Say } from '../../ui/Say'
import { play } from '../../ui/sounds'
import { TileFace } from '../../ui/Tile'
import type { Result, TaskType } from '../types'
import type { SortData } from './make'

const sort: TaskType<SortData> = {
  type: 'sort',
  general: false,
  make: () => null, // Sorting needs a group of items, so plan.ts builds it with makeSort.
  View({ task, results, onAnswer }) {
    const { trays, tiles } = task.data
    const [picked, setPicked] = useState<string | null>(null)
    const [placed, setPlaced] = useState<Result[]>([])
    const last = placed.at(-1)
    const lastTile = tiles.find((t) => t.item === last?.item)

    const drop = (item: string | null, tray: string) => {
      const tile = tiles.find((t) => t.item === item)
      if (!tile || placed.some((p) => p.item === item)) return
      const next = [...placed, { item: tile.item, right: tile.tray === Number(tray), chose: null }]
      if (tile.tray === Number(tray)) play('place')
      setPlaced(next)
      setPicked(null)
      if (next.length === tiles.length) onAnswer(next)
    }
    return (
      <div className="task task-sort">
        <Say as="h1" lines={task.prompt} also={trays.map((t) => `${t}?`)} />
        <div className="bench bench-row">
          {tiles.map((t) => placed.some((p) => p.item === t.item) ? <span key={t.item} className="tile tile-mid tile-gone" aria-hidden="true" /> : (
            <Draggable key={t.item} className="tile tile-mid" picked={picked === t.item} onPick={() => setPicked(picked === t.item ? null : t.item)} onDrop={(tray) => drop(t.item, tray)}>
              <TileFace symbol={t.symbol} number={t.number} name={t.name} />
            </Draggable>
          ))}
        </div>
        <div className="trays">
          {trays.map((label, i) => (
            <button key={label} type="button" className={`tray${picked ? ' is-open' : ''}${results ? ' is-lit' : ''}`} data-drop={i} disabled={!!results} onClick={() => drop(picked, String(i))}>
              <span className="tray-label">{label}</span>
              <span className="tray-tiles">
                {placed.map((p) => tiles.find((t) => t.item === p.item)!).filter((t) => t.tray === i).map((t) => <span key={t.item} className="tile tile-mid"><TileFace symbol={t.symbol} number={t.number} name={t.name} /></span>)}
              </span>
            </button>
          ))}
        </div>
        <div className="sort-note">
          {last && lastTile ? <Say live lines={[last.right ? child.yes : child.notThisTime, lastTile.reason]} /> : <p className="hint">{child.task.sortHint}</p>}
        </div>
      </div>
    )
  },
}
export default sort
