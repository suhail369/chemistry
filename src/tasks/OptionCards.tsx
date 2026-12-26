import { Icon } from '../art/icons'
import { Scene } from '../art/scenes'
import { TileFace } from '../ui/Tile'
import type { ItemId } from '../engine/types'
import type { Option, Result } from './types'

interface Props {
  options: Option[]
  answer: string
  item: ItemId
  results: Result[] | null
  picked: string | null
  onPick: (option: Option) => void
}

/** Large cards to choose from. After an answer, the right card lifts forward with a tick. */
export function OptionCards({ options, answer, results, picked, onPick }: Props) {
  return (
    <div className={`cards cards-${options.length}${options[0].art ? ' cards-art' : ''}`} role="group">
      {options.map((o) => {
        const state = !results ? '' : o.id === answer ? ' is-right' : o.id === picked ? ' is-picked-wrong' : ' is-faded'
        return (
          <button key={o.id} type="button" className={`card-option${state}`} disabled={!!results} onClick={() => onPick(o)}>
            {o.art && <Scene name={o.art} />}
            {o.symbol && <span className="card-symbol"><TileFace symbol={o.symbol} /></span>}
            {o.hint && <span className="hidden">{o.hint}</span>}
            {o.label && <span className="card-label">{o.label}</span>}
            {results && o.id === answer && <span className="tick"><Icon name="check" /></span>}
          </button>
        )
      })}
    </div>
  )
}
