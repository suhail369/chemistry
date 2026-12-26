import type { ReactNode } from 'react'

/** The enamel tile used everywhere an element appears. */
/** `say` is extra text for screen readers. The spaces keep "2 He helium" from being read as one word. */
export function TileFace({ symbol, number, name, extra, say }: { symbol: string; number?: number; name?: string; extra?: ReactNode; say?: string }) {
  return (
    <>
      {number !== undefined && <span className="tile-number">{number} </span>}
      <span className={`tile-symbol${/[gpqy]/.test(symbol) ? ' tile-symbol-tail' : ''}`}>{symbol} </span>
      {name && <span className={`tile-name${name.length > 9 ? ' tile-name-long' : name.length < 7 ? ' tile-name-short' : ''}`}>{name}</span>}
      {extra}
      {say && <span className="hidden"> {say}</span>}
    </>
  )
}
