import { useContext, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router'
import { Icon, Picture, type IconName } from '../art/icons'
import { FamilyContext, PlayerContext } from '../app/context'
import { child as t } from '../text/en'
import { allowSounds, play } from './sounds'
import { stopSpeaking } from './speech'

/** Always shows who is playing, so nobody plays on someone else's progress by mistake. */
export function TopBar({ middle, home = true }: { middle?: ReactNode; home?: boolean }) {
  const player = useContext(PlayerContext)
  const family = useContext(FamilyContext)
  const go = useNavigate()
  if (!player || !family) return null
  const { child } = player
  const { autoRead, sounds } = child.settings
  return (
    <header className={`topbar${home ? '' : ' topbar-home'}`}>
      <div className="who">
        <span className={`avatar colour-${child.colour}`}><Picture name={child.picture} /></span>
        <span className="who-name">{child.name}</span>
        <button type="button" className="quiet" onClick={() => go('/')}>{t.notYou}</button>
      </div>
      <div className="topbar-middle">{middle}</div>
      <div className="topbar-end">
        <button type="button" className={`toggle${autoRead ? ' is-on' : ''}`} aria-pressed={autoRead} aria-label={`${t.readToMe}: ${autoRead ? t.on : t.off}`}
          onClick={() => { stopSpeaking(); family.store.saveChild({ ...child, settings: { ...child.settings, autoRead: !autoRead } }) }}>
          <Icon name="speaker" /><span>{t.readToMe}: {autoRead ? t.on : t.off}</span>
        </button>
        <button type="button" className={`toggle toggle-round${sounds ? ' is-on' : ''}`} aria-pressed={sounds} aria-label={`${t.sounds}: ${sounds ? t.on : t.off}`} title={`${t.sounds}: ${sounds ? t.on : t.off}`}
          onClick={() => {
            allowSounds(!sounds)
            play('place') // Heard only when turning them on.
            family.store.saveChild({ ...child, settings: { ...child.settings, sounds: !sounds } })
          }}>
          <Icon name={sounds ? 'sounds' : 'soundsOff'} />
        </button>
        {home && <Link className="round" to="/home" aria-label={t.back}><Icon name="close" /></Link>}
      </div>
    </header>
  )
}

export function Steps({ steps, now, challenge = '' }: { steps: IconName[]; now: number; challenge?: string }) {
  const names: Partial<Record<IconName, string>> = { ...t.steps, challenge }
  return (
    <ol className="steps">
      {steps.map((s, i) => (
        <li key={s} className={i < now ? 'is-done' : i === now ? 'is-now' : ''} aria-current={i === now ? 'step' : undefined}>
          <Icon name={i < now ? 'check' : s} /><span className="hidden">{names[s]}</span>
        </li>
      ))}
    </ol>
  )
}
