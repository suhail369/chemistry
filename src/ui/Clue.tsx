import { contentOf, ideaOf } from '../content'
import type { ItemId } from '../engine/types'
import { child } from '../text/en'
import { Words } from './Say'

const clueOf = (id: ItemId) => contentOf(id)?.clue ?? ideaOf(id)?.clue

/** What the speaker button reads after the main sentence. Empty when there is none. */
export const clueLines = (id: ItemId) => {
  const clue = clueOf(id)
  return clue ? [`${child.clue}.`, ...clue.map((l) => l.text)] : []
}

/** A short trick for remembering. */
export function Clue({ id }: { id: ItemId }) {
  const clue = clueOf(id)
  if (!clue) return null
  return <p className="clue"><b>{child.clue}</b> {clue.map((l) => <span key={l.text} className="sentence"><Words text={l.text} />&nbsp;</span>)}</p>
}
