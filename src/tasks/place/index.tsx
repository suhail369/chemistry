import { useState } from 'react'
import { child } from '../../text/en'
import { Draggable } from '../../ui/Draggable'
import { PeriodicGrid } from '../../ui/PeriodicGrid'
import { Say } from '../../ui/Say'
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
      onAnswer([{ item: task.item, right: id === key(answer), chose: null }])
    }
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
        <PeriodicGrid label={child.table.title} tools={bench} tile={(e) => {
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
