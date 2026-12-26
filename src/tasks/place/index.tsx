import { useState } from 'react'
import { ELEMENTS } from '../../content'
import { child } from '../../text/en'
import { Draggable } from '../../ui/Draggable'
import { PeriodicGrid } from '../../ui/PeriodicGrid'
import { Say } from '../../ui/Say'
import { play } from '../../ui/sounds'
import { TileFace } from '../../ui/Tile'
import type { TaskType } from '../types'
import { make, type PlaceData } from './make'

const place: TaskType<PlaceData> = {
  type: 'place',
  general: true,
  make,
  View({ task, results, onAnswer }) {
    const { tile, cells, answer } = task.data
    const [picked, setPicked] = useState(false)
    const [chose, setChose] = useState<string | null>(null)
    const key = (c: { row: number; col: number }) => `${c.row},${c.col}`
    const drop = (id: string) => {
      if (results) return
      setPicked(false)
      setChose(id)
      const right = id === key(answer)
      if (right) play('place')
      onAnswer([{ item: task.item, right, chose: null }])
    }
    const symbolAt = (c: { row: number; col: number }) => ELEMENTS.find((e) => key(e) === key(c))!.symbol
    // Starts at the middle place, never at the right one on purpose. After an answer it shows the right one.
    const middle = [...cells].sort((a, b) => a.col - b.col)[Math.floor(cells.length / 2)]
    const bench = (
      <div className="bench">
        {results ? <span className="tile tile-big tile-gone" aria-hidden="true" /> : (
          <Draggable className="tile tile-big" picked={picked} onPick={() => setPicked(!picked)} onDrop={drop}>
            <TileFace symbol={tile.symbol} number={tile.number} name={tile.name} />
          </Draggable>
        )}
        {!results && <p className="hint">{child.home.tap}</p>}
      </div>
    )
    return (
      <div className="task task-place">
        <Say as="h1" lines={task.prompt} />
        <PeriodicGrid label={child.table.title} tools={bench} startAt={symbolAt(results ? answer : middle)} marks={cells.map(symbolAt)} tile={(e) => {
          const id = key(e)
          if (results && id === key(answer)) return <span className="tile landed-home"><TileFace symbol={tile.symbol} number={tile.number} /></span>
          const n = cells.findIndex((c) => key(c) === id)
          if (n < 0) return <span className="blank" aria-hidden="true" />
          return <button type="button" data-drop={id} disabled={!!results} className={`home-cell${picked ? ' is-open' : ''}${results ? (chose === id ? ' is-picked-wrong' : ' is-faded') : ''}`} aria-label={`${n + 1}: row ${e.row}, column ${e.col}`} onClick={() => drop(id)} />
        }} />
      </div>
    )
  },
}
export default place
