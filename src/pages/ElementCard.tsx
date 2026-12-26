import { useEffect, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import { Icon, Picture, pictureNames, Specimen } from '../art/icons'
import { Scene } from '../art/scenes'
import { useFamily, usePlayer } from '../app/context'
import { bySymbol, contentOf, type Element } from '../content'
import { now, today } from '../data/clock'
import { SessionRecorder } from '../data/recorder'
import { deviceId } from '../data/store'
import { stageOf } from '../engine/schedule'
import { child } from '../text/en'
import { Clue, clueLines } from '../ui/Clue'
import { Say } from '../ui/Say'

const MAX_TRICKS = 3

/** The plain sentence for elements that have no lesson yet. Built only from checked data. */
function plainLines(e: Element): string[] {
  const c = child.card
  if (!e.kind || !e.state) return [c.unknown]
  return [c[e.kind](e.name.toLowerCase()), c[e.state]]
}

export function ElementCard() {
  const { symbol = '' } = useParams()
  const element = bySymbol(symbol)
  const { store } = useFamily()
  const player = usePlayer()
  const go = useNavigate()
  const dialog = useRef<HTMLDialogElement>(null)
  const [more, setMore] = useState(false)
  const id = element?.id ?? ''
  const wasMet = !!player.progress[id]

  useEffect(() => { if (element && !dialog.current?.open) dialog.current?.showModal() }, [element])

  // Opening a card counts as seeing the element, which matters when measuring long gaps.
  const noted = useRef('')
  useEffect(() => {
    if (!wasMet || noted.current === id) return
    noted.current = id
    const recorder = new SessionRecorder({
      id: `explore-${deviceId()}-${today()}`, phase: 'periodic-table', kind: 'explore', deviceId: deviceId(), now, others: player.latest,
      save: (session, changed) => store.saveSession(player.child.id, session, changed),
    })
    recorder.saw(id)
  }, [id, wasMet, player, store])

  if (!element) return null
  const content = contentOf(id)
  const known = content && wasMet
  const stage = stageOf(player.progress[id])
  const family = child.table.family[element.family ?? 'unknown']
  const tricks = player.child.tricks[id] ?? []
  const close = () => go('/periodic-table')
  const toggleTrick = (name: string) => {
    const next = tricks.includes(name) ? tricks.filter((t) => t !== name) : [...tricks, name].slice(-MAX_TRICKS)
    store.saveChild({ ...player.child, tricks: { ...player.child.tricks, [id]: next } })
  }

  return (
    <dialog ref={dialog} className="card" onClose={close} onClick={(e) => { if (e.target === dialog.current) dialog.current.close() }} aria-label={element.name}>
      <div className="card-body">
        <button type="button" className="round card-close" onClick={() => dialog.current?.close()} aria-label={child.close}><Icon name="close" /></button>
        <div className="card-front">
          <div className="card-picture">{content ? <Scene name={content.pictures[0].art} /> : <StateShape state={element.state} />}</div>
          <div className="card-words">
            <div className="card-head">
              <span className="card-number">{element.number}</span>
              <span className="card-big">{element.symbol}</span>
              <span className="card-name">{element.name}</span>
            </div>
            <Say lines={content ? [content.front.text] : plainLines(element)} also={[`${element.name}.`, ...(known ? clueLines(id) : [])]} />
            {known && <Clue id={id} />}
            <p className={`card-family family-${element.family ?? 'unknown'}`}><i aria-hidden="true" />{family.name}{family.real && <small> {family.real}</small>}</p>
            <p className="card-stage"><Specimen stage={stage} />{child.table.stage[stage]}</p>
            {known && <button type="button" className="go go-plain" aria-expanded={more} onClick={() => setMore(!more)}>{more ? child.card.tellLess : child.card.tellMore}</button>}
          </div>
        </div>
        {known && more && (
          <div className="card-more">
            {content.more.map((m) => <section key={m.label}><h2>{m.label}</h2><Say lines={m.lines.map((l) => l.text)} auto={false} /></section>)}
            <section className="trick">
              <h2>{child.card.trick}</h2>
              <Say lines={[child.card.trickHelp]} auto={false} />
              <div className="trick-pictures">{pictureNames.map((n) => <button key={n} type="button" aria-pressed={tricks.includes(n)} className={tricks.includes(n) ? 'is-on' : ''} aria-label={child.pictures[n as keyof typeof child.pictures]} onClick={() => toggleTrick(n)}><Picture name={n} /></button>)}</div>
            </section>
          </div>
        )}
      </div>
    </dialog>
  )
}

function StateShape({ state }: { state: Element['state'] }) {
  if (state === 'gas') return <Scene name="gas" />
  return (
    <svg viewBox="0 0 320 240" className="scene" aria-hidden="true">
      <rect width="320" height="240" fill="#dfe9df" />
      <rect y="190" width="320" height="50" fill="#a9b9a6" />
      {state === 'solid' && <path d="M96 190l16-74 46-38 54 22 22 90z" fill="#6f8f86" stroke="#17261f" strokeWidth="5" strokeLinejoin="round" />}
      {state === 'solid' && <path d="M112 116l50 20 50-36M162 136l-6 54" stroke="#17261f" strokeWidth="4" fill="none" strokeLinejoin="round" />}
      {state === 'liquid' && <path d="M70 196c0-22 40-26 60-40s56-10 70 6 54 12 54 34z" fill="#8a9bb0" stroke="#17261f" strokeWidth="5" strokeLinejoin="round" />}
      {!state && <rect x="104" y="60" width="112" height="130" rx="16" fill="none" stroke="#4a5a52" strokeWidth="6" strokeDasharray="14 12" />}
    </svg>
  )
}
