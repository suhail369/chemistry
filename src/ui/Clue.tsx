import { contentOf } from '../content'
import type { ItemId } from '../engine/types'
import { child } from '../text/en'
import { Words } from './Say'

/** What the speaker button reads after the main sentence. Empty for big ideas, which have no symbol. */
export const clueLines = (id: ItemId) => {
  const clue = contentOf(id)?.clue
  return clue ? [`${child.clue}.`, ...clue.map((l) => l.text)] : []
}

/** A short trick for remembering the symbol. */
export function Clue({ id }: { id: ItemId }) {
  const clue = contentOf(id)?.clue
  if (!clue) return null
  return <p className="clue"><b>{child.clue}</b> {clue.map((l) => <span key={l.text} className="sentence"><Words text={l.text} />&nbsp;</span>)}</p>
}
