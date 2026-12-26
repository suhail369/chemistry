import { useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react'
import { ELEMENTS, type Element } from '../content'
import { child } from '../text/en'

interface Props {
  /** What to draw for one element. */
  tile: (e: Element, tabIndex: number) => ReactNode
  label: string
  /** Arrow keys move between the buttons, so Tab does not stop 118 times. */
  roving?: boolean
  /** On a narrow screen, slides sideways to this element. */
  startAt?: string
  /** On a narrow screen, slides sideways to this element, but never moves the page up or down. */
  pointAt?: string
  /** Shown on the small map, so places outside the view can be found. */
  marks?: string[]
  /** Sits in the empty space at the top of the table, or above it when the table has to pan. */
  tools?: ReactNode
  /** The class that colours an element on the small map. Its family, unless told otherwise. */
  tint?: (e: Element) => string
  /** Sits beside the two long rows' note, or under the tools when the table has to pan. */
  foot?: ReactNode
}

/** The 18-column table. On narrow screens it pans sideways, with a small map, and tiles never shrink. */
export function PeriodicGrid({ tile, label, roving, startAt, pointAt, marks, tools, foot, tint = (e) => `family-${e.family ?? 'unknown'}` }: Props) {
  const scroller = useRef<HTMLDivElement>(null)
  const [view, setView] = useState<{ left: number; width: number } | null>(null)
  const [focused, setFocused] = useState(startAt ?? 'H')
  const [start, setStart] = useState(startAt)
  if (start !== startAt) { setStart(startAt); setFocused(startAt ?? 'H') }

  useLayoutEffect(() => {
    const el = scroller.current!
    const measure = () => setView(el.scrollWidth > el.clientWidth + 4 ? { left: el.scrollLeft / el.scrollWidth, width: el.clientWidth / el.scrollWidth } : null)
    measure()
    el.addEventListener('scroll', measure, { passive: true })
    const watch = new ResizeObserver(measure)
    watch.observe(el)
    return () => { el.removeEventListener('scroll', measure); watch.disconnect() }
  }, [])

  // The table can only slide once it is known to be wider than the screen.
  const panning = !!view
  useLayoutEffect(() => {
    if (panning && startAt) scroller.current!.querySelector(`[data-cell="${startAt}"]`)?.scrollIntoView({ block: 'nearest', inline: 'center' })
  }, [panning, startAt])
  useLayoutEffect(() => {
    const el = scroller.current!, cell = pointAt && el.querySelector<HTMLElement>(`[data-cell="${pointAt}"]`)
    if (!panning || !cell) return
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollTo({ left: cell.offsetLeft + cell.offsetWidth / 2 - el.clientWidth / 2, behavior: still ? 'auto' : 'smooth' })
  }, [panning, pointAt])

  const onKeyDown = (e: KeyboardEvent) => {
    const step = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] }[e.key]
    // Only tiles use the arrow keys this way. The slider sits inside the table too, and needs them for itself.
    if (!roving || !step || !(e.target as HTMLElement).closest('.cell')) return
    e.preventDefault()
    const from = ELEMENTS.find((x) => x.symbol === focused)!
    const ahead = ELEMENTS.filter((x) => (step[0] ? (x.row - from.row) * step[0] > 0 : x.row === from.row && (x.col - from.col) * step[1] > 0))
    const cost = (x: Element) => Math.abs(x.row - from.row) * (step[0] ? 20 : 1) + Math.abs(x.col - from.col)
    const next = ahead.sort((a, b) => cost(a) - cost(b))[0]
    if (!next) return
    setFocused(next.symbol)
    scroller.current?.querySelector<HTMLElement>(`[data-symbol="${next.symbol}"]`)?.focus()
  }

  return (
    <div className={`grid-wrap${view ? ' is-panning' : ''}`}>
      {view && tools}
      {view && foot}
      <div className="grid-scroll" ref={scroller} onKeyDown={onKeyDown}>
        <div className="grid" role="group" aria-label={label}>
          {ELEMENTS.map((e) => (
            <div key={e.symbol} className="cell" data-cell={e.symbol} style={{ gridRow: e.row, gridColumn: e.col } as CSSProperties}>
              {tile(e, !roving || e.symbol === focused ? 0 : -1)}
            </div>
          ))}
          {tools && !view && <div className="grid-gap">{tools}</div>}
          <div className="grid-link family-top" style={{ gridRow: 6, gridColumn: 3 }} aria-hidden="true">57–71</div>
          <div className="grid-link family-bottom" style={{ gridRow: 7, gridColumn: 3 }} aria-hidden="true">89–103</div>
          <div className="grid-join" aria-hidden="true" />
          <p className="grid-note" style={{ gridRow: 8 }}>{child.table.rowLink}</p>
          {foot && !view && <div className="grid-foot">{foot}</div>}
        </div>
      </div>
      {view && (
        <div className="map" aria-hidden="true" onPointerDown={(e) => {
          const box = e.currentTarget.getBoundingClientRect()
          const el = scroller.current!
          el.scrollTo({ left: ((e.clientX - box.left) / box.width) * el.scrollWidth - el.clientWidth / 2, behavior: 'smooth' })
        }}>
          {ELEMENTS.map((e) => <i key={e.symbol} className={`${tint(e)}${marks?.includes(e.symbol) ? ' is-marked' : ''}`} style={{ gridRow: e.row, gridColumn: e.col }} />)}
          <b style={{ left: `${view.left * 100}%`, width: `${view.width * 100}%` }} />
        </div>
      )}
    </div>
  )
}
