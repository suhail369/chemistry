import { useState } from 'react'
import { Icon } from '../../art/icons'
import { Scene } from '../../art/scenes'
import { Draggable } from '../../ui/Draggable'
import { Say } from '../../ui/Say'
import { play } from '../../ui/sounds'
import { TileFace } from '../../ui/Tile'
import type { TaskType } from '../types'
import { make, type MatchData } from './make'

const match: TaskType<MatchData> = {
  type: 'match',
  general: true,
  make,
  View({ task, results, onAnswer }) {
    const { tile, targets, answer } = task.data
    const [picked, setPicked] = useState(false)
    const [chose, setChose] = useState<string | null>(null)
    const drop = (id: string) => {
      const target = targets.find((t) => t.id === id)
      if (!target || results) return
      setPicked(false)
      setChose(id)
      if (id === answer) play('place')
      onAnswer([{ item: task.item, right: id === answer, chose: id === answer ? null : target.item }])
    }
    return (
      <div className="task task-match">
        <Say as="h1" lines={task.prompt} also={targets.map((t) => `${t.label}.`)} />
        <div className="bench">
          {results ? <span className="tile tile-big tile-gone" aria-hidden="true" /> : (
            <Draggable className="tile tile-big" picked={picked} onPick={() => setPicked(!picked)} onDrop={drop}>
              <TileFace symbol={tile.symbol} number={tile.number} say={tile.name} />
            </Draggable>
          )}
        </div>
        <div className={`cards cards-art cards-${targets.length}`}>
          {targets.map((t) => {
            const state = !results ? (picked ? ' is-open' : '') : t.id === answer ? ' is-right' : t.id === chose ? ' is-picked-wrong' : ' is-faded'
            return (
              <button key={t.id} type="button" data-drop={t.id} className={`card-option${state}`} disabled={!!results} onClick={() => drop(t.id)}>
                <span className="card-picture">
                  <Scene name={t.art!} on={!!results && t.id === answer} />
                  {results && t.id === answer && <span className="tile landed" aria-hidden="true"><TileFace symbol={tile.symbol} number={tile.number} /></span>}
                </span>
                <span className="card-label">{t.label}</span>
                {results && t.id === answer && <span className="tick"><Icon name="check" /></span>}
              </button>
            )
          })}
        </div>
      </div>
    )
  },
}
export default match
