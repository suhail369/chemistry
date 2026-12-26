import { useState } from 'react'
import { child } from '../../text/en'
import { Scene } from '../../art/scenes'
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
    const { trays, tiles, together } = task.data
    const keyOf = (t: SortData['tiles'][number]) => t.key ?? t.item
    const face = (t: SortData['tiles'][number]) => (t.art ? <><Scene name={t.art} /><span className="part-tile-name">{t.name}</span></> : <TileFace symbol={t.symbol} number={t.number} name={t.name} />)
    const size = (t: SortData['tiles'][number]) => (t.art ? 'part-tile' : 'tile tile-mid')
    const [picked, setPicked] = useState<string | null>(null)
    const [placed, setPlaced] = useState<(Result & { key: string })[]>([])
    const last = placed.at(-1)
    const lastTile = tiles.find((t) => keyOf(t) === last?.key)

    const drop = (key: string | null, tray: string) => {
      const tile = tiles.find((t) => keyOf(t) === key)
      if (!tile || placed.some((p) => p.key === key)) return
      const next = [...placed, { key: keyOf(tile), item: tile.item, right: tile.tray === Number(tray), chose: null }]
      if (tile.tray === Number(tray)) play('place')
      setPlaced(next)
      setPicked(null)
      if (next.length === tiles.length) onAnswer(together ? [{ item: task.item, right: next.every((r) => r.right), chose: null }] : next.map(({ key: _, ...r }) => r))
    }
    return (
      <div className="task task-sort">
        <Say as="h1" lines={task.prompt} also={trays.map((t) => `${t}?`)} />
        <div className="bench bench-row">
          {tiles.map((t) => placed.some((p) => p.key === keyOf(t)) ? <span key={keyOf(t)} className={`${size(t)} tile-gone`} aria-hidden="true" /> : (
            <Draggable key={keyOf(t)} className={size(t)} picked={picked === keyOf(t)} onPick={() => setPicked(picked === keyOf(t) ? null : keyOf(t))} onDrop={(tray) => drop(keyOf(t), tray)}>
              {face(t)}
            </Draggable>
          ))}
        </div>
        <div className="trays">
          {trays.map((label, i) => (
            <button key={label} type="button" className={`tray${picked ? ' is-open' : ''}${results ? ' is-lit' : ''}`} data-drop={i} disabled={!!results} onClick={() => drop(picked, String(i))}>
              <span className="tray-label">{label}</span>
              <span className="tray-tiles">
                {placed.map((p) => tiles.find((t) => keyOf(t) === p.key)!).filter((t) => t.tray === i).map((t) => <span key={keyOf(t)} className={size(t)}>{face(t)}</span>)}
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
