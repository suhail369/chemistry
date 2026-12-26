import { useRef, useState, type ReactNode } from 'react'

const START_DISTANCE = 8

interface Props {
  className: string
  picked: boolean
  disabled?: boolean
  /** Tap, click, Enter or Space. The child then taps where it should go. */
  onPick: () => void
  /** The value of data-drop on whatever is under the finger. */
  onDrop: (target: string) => void
  children: ReactNode
}

/** A tile that can be dragged, or tapped and then placed. Both ways always work. */
export function Draggable({ className, picked, disabled, onPick, onDrop, children }: Props) {
  const start = useRef<{ x: number; y: number } | null>(null)
  const dragged = useRef(false)
  const [move, setMove] = useState<{ x: number; y: number } | null>(null)

  return (
    <button
      type="button"
      className={`${className} draggable${picked ? ' is-picked' : ''}${move ? ' is-dragging' : ''}`}
      style={move ? { transform: `translate(${move.x}px, ${move.y}px) rotate(-3deg)` } : undefined}
      aria-pressed={picked}
      disabled={disabled}
      onPointerDown={(e) => {
        if (e.button !== 0) return
        start.current = { x: e.clientX, y: e.clientY }
        dragged.current = false
        e.currentTarget.setPointerCapture(e.pointerId)
      }}
      onPointerMove={(e) => {
        if (!start.current) return
        const x = e.clientX - start.current.x, y = e.clientY - start.current.y
        if (!dragged.current && Math.hypot(x, y) < START_DISTANCE) return
        dragged.current = true
        setMove({ x, y })
      }}
      onPointerUp={(e) => {
        start.current = null
        if (!dragged.current) return
        setMove(null)
        const me = e.currentTarget
        me.style.pointerEvents = 'none'
        const target = document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>('[data-drop]')
        me.style.pointerEvents = ''
        if (target?.dataset.drop) onDrop(target.dataset.drop)
      }}
      onPointerCancel={() => { start.current = null; dragged.current = false; setMove(null) }}
      onClick={() => {
        if (dragged.current) { dragged.current = false; return }
        onPick()
      }}
    >
      {children}
    </button>
  )
}
