import type { Card } from '../tasks/atom'
import { child } from '../text/en'
import { TileFace } from './Tile'

/** What the atom should be. The tile gives the number, and only the neutrons are written out. */
export const OrderCard = ({ card }: { card: Card }) => (
  <div className="order-card">
    <b>{child.atom.card}</b>
    <span className="tile tile-mid"><TileFace symbol={card.symbol} number={card.number} name={card.name} /></span>
    {card.neutrons !== null && <span>{child.atom.count('n', card.neutrons)}</span>}
  </div>
)
