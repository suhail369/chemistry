import type { CSSProperties } from 'react'
import { Place } from '../art/places'
import { celsiusAt, LAST, PLACES, STEPS } from '../content/periodic-table/heat'
import { child } from '../text/en'
import { playStep } from './sounds'

/** Drag from the coldest cold to the Sun, or tap a place. The number of degrees stays small: the places matter more. */
export function HeatSlider({ step, onStep }: { step: number; onStep: (step: number) => void }) {
  const t = child.table
  const celsius = celsiusAt(step)
  const here = step % STEPS === 0 ? PLACES[step / STEPS] : undefined

  const move = (next: number) => {
    if (next === step) return
    // Reaching or passing a place rings its note. The hotter the place, the higher the note.
    const passed = next > step ? Math.floor(next / STEPS) : Math.ceil(next / STEPS)
    if (next > step ? passed * STEPS > step : passed * STEPS < step) playStep(passed + 2)
    onStep(next)
  }

  return (
    <div className="heat">
      <div className="heat-head">
        <span>{t.slide}</span>
        <b className="heat-degrees">{t.degrees(celsius)}</b>
      </div>
      <input type="range" className="heat-slider" min={0} max={LAST} step={1} value={step} style={{ '--at': step / LAST } as CSSProperties}
        aria-label={t.slide} aria-valuetext={`${t.saidDegrees(celsius)}${here ? `, ${here.name}` : ''}`} onChange={(e) => move(Number(e.currentTarget.value))} />
      <div className="heat-places">
        {PLACES.map((p, i) => (
          <button key={p.art} type="button" className={here === p ? 'is-on' : ''} aria-pressed={here === p} onClick={() => move(i * STEPS)}>
            <Place name={p.art} /><span>{p.name}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
