import { Fragment, useContext, useEffect } from 'react'
import { Icon } from '../art/icons'
import { child } from '../text/en'
import { PlayerContext } from '../app/context'
import { speak, stopSpeaking } from './speech'

/** Shows [He] as a bold symbol, and tells screen readers to spell it. */
export function Words({ text }: { text: string }) {
  return text.split(/(\[[A-Za-z]+\])/).map((part, i) => {
    if (!part.startsWith('[')) return <Fragment key={i}>{part}</Fragment>
    const symbol = part.slice(1, -1)
    return <span key={i} className="sym"><span aria-hidden="true">{symbol}</span><span className="hidden">{[...symbol].join(' ')}</span></span>
  })
}

export function Speaker({ lines, small }: { lines: string[]; small?: boolean }) {
  return (
    <button type="button" className={`speaker${small ? ' speaker-small' : ''}`} onClick={() => speak(lines)} aria-label={child.hear}>
      <Icon name="speaker" />
    </button>
  )
}

interface SayProps {
  lines: string[]
  /** Read after the lines, such as the names of the choices. */
  also?: string[]
  as?: 'h1' | 'p'
  /** Announced by screen readers when it changes. */
  live?: boolean
  /** Set to false when another sentence on the screen is the main one. */
  auto?: boolean
}

/** A sentence, or two that belong together, with one large speaker button. */
export function Say({ lines, also = [], as: Tag = 'p', live, auto = true }: SayProps) {
  const player = useContext(PlayerContext)
  const readToMe = auto && !!player?.child.settings.autoRead
  const all = [...lines, ...also]
  const key = all.join('|')
  useEffect(() => {
    if (readToMe) speak(key.split('|'))
    return stopSpeaking
  }, [key, readToMe])
  return (
    <div className="say" aria-live={live ? 'polite' : undefined}>
      <Speaker lines={all} />
      <Tag className="say-text">{lines.map((l, i) => <span key={i} className="sentence"><Words text={l} /> </span>)}</Tag>
    </div>
  )
}
