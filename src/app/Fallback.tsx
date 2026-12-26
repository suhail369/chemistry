import { Component, type ReactNode } from 'react'
import { child } from '../text/en'

/** If something breaks, a child sees one button and not a blank page. Every answer so far is already saved. */
export class Fallback extends Component<{ children: ReactNode }, { broken: boolean }> {
  state = { broken: false }
  static getDerivedStateFromError() {
    return { broken: true }
  }
  render() {
    if (!this.state.broken) return this.props.children
    return <main className="players"><h1>{child.oops}</h1><div className="row"><button type="button" className="go" onClick={() => location.assign('/')}>{child.next}</button></div></main>
  }
}
