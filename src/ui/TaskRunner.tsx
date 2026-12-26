import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Icon } from '../art/icons'
import type { Step } from '../engine/types'
import { taskType } from '../tasks/registry'
import type { Result, Task } from '../tasks/types'
import { child } from '../text/en'
import { Clue, clueLines } from './Clue'
import { Say } from './Say'
import { play } from './sounds'

export interface QueuedTask {
  task: Task
  /** practice never counts: second tries, and putting the tile home after a box 4 question. */
  step: Step
}

interface Props {
  tasks: QueuedTask[]
  /** Called once per task, as soon as the child answers. */
  onAnswer: (task: Task, step: Step, results: Result[]) => void
  onDone: () => void
  side?: (finished: number) => ReactNode
}

/** Runs tasks one at a time. A missed task comes back once at the end, unless it is about something not taught yet. */
export function TaskRunner({ tasks, onAnswer, onDone, side }: Props) {
  const [queue, setQueue] = useState(tasks)
  const [index, setIndex] = useState(0)
  const [results, setResults] = useState<Result[] | null>(null)
  const [finished, setFinished] = useState(0)
  const frame = useRef<HTMLDivElement>(null)
  const next = useRef<HTMLButtonElement>(null)
  const current = queue[index]

  useEffect(() => { frame.current?.querySelector<HTMLElement>('h1')?.focus?.() }, [index])
  useEffect(() => {
    if (!results) return
    next.current?.focus({ preventScroll: true })
    // On a phone the right answer could be behind the feedback, or off the side of the chart.
    const shown = frame.current?.querySelector<HTMLElement>('.is-right, .bowl, .landed-home')
    if (!shown) return
    shown.style.scrollMarginBottom = `${frame.current!.querySelector<HTMLElement>('.feedback')!.offsetHeight + 8}px`
    shown.scrollIntoView({ block: 'nearest', inline: 'center' })
  }, [results])

  if (!current) return null
  const { task, step } = current
  const { View, clue } = taskType(task.type)
  const right = !!results?.every((r) => r.right)
  const helps = !!clue && !!results && !right
  const again = step === 'practice' && index >= tasks.length

  const answer = (r: Result[]) => {
    if (results) return
    setResults(r)
    onAnswer(task, step, r)
    const ok = r.every((x) => x.right)
    if (ok) { play('right'); setFinished((n) => n + 1) }
    else if (step !== 'practice' && step !== 'try') setQueue([...queue, { task, step: 'practice' }])
  }
  const advance = () => {
    setResults(null)
    if (index + 1 < queue.length) setIndex(index + 1)
    else onDone()
  }

  return (
    <div className={`runner${side ? ' runner-side' : ''}`} ref={frame}>
      {side && <div className="side">{side(finished)}</div>}
      <section className="paper paper-task" key={index}>
        {again && !results && <p className="again">{child.tryAgain}</p>}
        <View task={task} results={results} onAnswer={answer} />
        <footer className="feedback" aria-live="polite">
          {results && (
            <>
              {task.type !== 'sort' && <Say lines={right ? task.right : task.wrong} also={helps ? clueLines(task.item) : []} />}
              {helps && <Clue id={task.item} />}
              <button type="button" className="go" ref={next} onClick={advance}>{child.next}<Icon name="next" /></button>
            </>
          )}
        </footer>
      </section>
    </div>
  )
}
