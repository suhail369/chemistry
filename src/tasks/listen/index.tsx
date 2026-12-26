import { useEffect, useState } from 'react'
import { Icon } from '../../art/icons'
import { child } from '../../text/en'
import { Say } from '../../ui/Say'
import { speak, stopSpeaking, useSpeaking, useVoice } from '../../ui/speech'
import { OptionCards } from '../OptionCards'
import type { TaskType } from '../types'
import { make, type ListenData } from './make'

const listen: TaskType<ListenData> = {
  type: 'listen',
  general: true,
  clue: true,
  make,
  View({ task, results, onAnswer }) {
    const { say, options, answer } = task.data
    const voice = useVoice()
    const speaking = useSpeaking()
    const [picked, setPicked] = useState<string | null>(null)
    const [word, setWord] = useState(false)
    useEffect(() => stopSpeaking, [])
    return (
      <div className="task task-listen">
        <Say as="h1" lines={task.prompt} auto={false} />
        <div className="listen-row">
          <button type="button" className={`hear${speaking ? ' is-speaking' : ''}`} onClick={() => speak([say])}>
            <Icon name="speaker" /><span>{child.tapToHear}</span>
          </button>
          {/* Sound never carries the meaning alone. */}
          {word || !voice || results ? <p className="heard">{say}</p> : <button type="button" className="quiet" onClick={() => setWord(true)}>{child.showWord}</button>}
        </div>
        <OptionCards options={options} answer={answer} item={task.item} results={results} picked={picked}
          onPick={(o) => { setPicked(o.id); onAnswer([{ item: task.item, right: o.id === answer, chose: o.id === answer ? null : o.item }]) }} />
      </div>
    )
  },
}
export default listen
