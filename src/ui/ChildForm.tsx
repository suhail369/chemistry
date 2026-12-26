import { useId, useState } from 'react'
import { Picture, pictureNames } from '../art/icons'
import { now } from '../data/clock'
import { LATER_PHASES, readChild, type Child } from '../data/records'
import { child as words, parent } from '../text/en'

export const COLOURS = ['red', 'blue', 'yellow', 'green', 'pink', 'orange'] as const

/** A new child gets a colour and picture that nobody else has yet. */
export function blankChild(others: Child[]): Child {
  const free = <T extends string>(all: readonly T[], used: string[]) => all.find((x) => !used.includes(x)) ?? all[0]
  return readChild(crypto.randomUUID(), {
    createdAt: now().getTime(),
    colour: free(COLOURS, others.map((c) => c.colour)),
    picture: free(pictureNames, others.map((c) => c.picture)),
  })
}

/** `phases` offers the later phases too. A new child starts with the first. */
export function ChildForm({ start, phases = false, onSave, onCancel }: { start: Child; phases?: boolean; onSave: (c: Child) => void; onCancel?: () => void }) {
  const [c, setC] = useState(start)
  const [error, setError] = useState(false)
  const id = useId()
  return (
    <form className="child-form" onSubmit={(e) => {
      e.preventDefault()
      const name = c.name.trim()
      if (!name) return setError(true)
      onSave({ ...c, name })
    }}>
      <label htmlFor={`${id}-name`}>{parent.name}</label>
      <input id={`${id}-name`} value={c.name} maxLength={24} autoComplete="off" aria-invalid={error} aria-describedby={`${id}-error`} onChange={(e) => { setError(false); setC({ ...c, name: e.target.value }) }} />
      <p id={`${id}-error`} className="form-error" role="status">{error ? parent.nameMissing : ''}</p>

      <fieldset><legend>{parent.colour}</legend>
        <div className="choices">{COLOURS.map((x) => <button key={x} type="button" className={`swatch colour-${x}`} aria-pressed={c.colour === x} aria-label={words.colours[x]} onClick={() => setC({ ...c, colour: x })} />)}</div>
      </fieldset>
      <fieldset><legend>{parent.picture}</legend>
        <div className="choices">{pictureNames.map((x) => <button key={x} type="button" className="pick-picture" aria-pressed={c.picture === x} aria-label={words.pictures[x as keyof typeof words.pictures]} onClick={() => setC({ ...c, picture: x })}><Picture name={x} /></button>)}</div>
      </fieldset>
      <fieldset><legend>{parent.newPerDay}</legend>
        <div className="choices">{([1, 2, 3] as const).map((n) => <button key={n} type="button" className="pick-number" aria-pressed={c.settings.newPerDay === n} onClick={() => setC({ ...c, settings: { ...c.settings, newPerDay: n } })}>{n}</button>)}</div>
        {c.settings.phases.length > 0 && <p className="help">{parent.newPerDayHelp}</p>}
      </fieldset>
      <fieldset><legend>{parent.startingPoint}</legend>
        <div className="choices">{([false, true] as const).map((x) => <button key={String(x)} type="button" className="pick-words" aria-pressed={c.settings.tryFirst === x} onClick={() => setC({ ...c, settings: { ...c.settings, tryFirst: x } })}>{x ? parent.tryFirst : parent.lessonsFirst}</button>)}</div>
        <p className="help">{c.settings.tryFirst ? parent.tryFirstHelp : parent.lessonsFirstHelp}</p>
      </fieldset>
      {phases && (
        <fieldset><legend>{parent.phases}</legend>
          {LATER_PHASES.map((x) => <label key={x} className="check"><input type="checkbox" checked={c.settings.phases.includes(x)} onChange={(e) => setC({ ...c, settings: { ...c.settings, phases: e.target.checked ? [...c.settings.phases, x] : c.settings.phases.filter((p) => p !== x) } })} />{parent.openPhase(parent.phaseName[x as keyof typeof parent.phaseName])}</label>)}
          <p className="help">{parent.openPhaseHelp}</p>
        </fieldset>
      )}
      <label className="check"><input type="checkbox" checked={c.settings.autoRead} onChange={(e) => setC({ ...c, settings: { ...c.settings, autoRead: e.target.checked } })} />{parent.autoRead}</label>
      <label className="check"><input type="checkbox" checked={c.settings.sounds} onChange={(e) => setC({ ...c, settings: { ...c.settings, sounds: e.target.checked } })} />{parent.sounds}</label>

      <div className="form-end">
        <button type="submit" className="plain-main">{parent.save}</button>
        {onCancel && <button type="button" className="plain" onClick={onCancel}>{parent.cancel}</button>}
      </div>
    </form>
  )
}
