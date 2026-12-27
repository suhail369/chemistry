import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router'
import { useFamily } from '../../app/context'
import { Icon } from '../../art/icons'
import { checkPin } from '../../data/pin'
import { saving } from '../../data/store'
import { parent as t } from '../../text/en'
import { PinPad } from '../../ui/PinPad'

const LOCK_AFTER_MS = 5 * 60_000

/** Asks for the PIN every time. Locks on leaving, or after 5 minutes without a touch. */
export function ParentGate() {
  const { store } = useFamily()
  const [open, setOpen] = useState(__DEMO__)
  useEffect(() => {
    if (!open || __DEMO__) return
    let timer = setTimeout(() => setOpen(false), LOCK_AFTER_MS)
    const active = () => { clearTimeout(timer); timer = setTimeout(() => setOpen(false), LOCK_AFTER_MS) }
    window.addEventListener('pointerdown', active)
    window.addEventListener('keydown', active)
    return () => { clearTimeout(timer); window.removeEventListener('pointerdown', active); window.removeEventListener('keydown', active) }
  }, [open])
  const unlock = useCallback(() => {
    setOpen(true)
    if (navigator.onLine) void store.tidy().catch(() => {}) // Tried again next time.
  }, [store])
  if (!open) return <main className="plain-page plain-center"><PinPad title={t.section} check={checkPin} onOpen={unlock}><Link className="plain-link" to="/">{t.backToPlaying}</Link></PinPad></main>
  return <ParentPages />
}

function ParentPages() {
  const saved = useSyncExternalStore(saving.subscribe, saving.isSaved)
  const { pathname, state } = useLocation()
  const page = useRef<HTMLElement>(null)
  // Keyboard and screen reader users start at the top of each new page.
  useEffect(() => { page.current?.querySelector<HTMLElement>('h1')?.focus({ preventScroll: true }); window.scrollTo(0, 0) }, [pathname])
  return (
    <div className="plain-page">
      <header className="plain-top">
        <nav className="plain-tabs" aria-label={t.tabs}>
          <NavLink to="/parent" end className={({ isActive }) => (isActive || pathname.startsWith('/parent/child/') ? 'active' : '')}>{t.overview}</NavLink>
          <NavLink to="/parent/children">{t.children}</NavLink>
          <NavLink to="/parent/data">{t.data}</NavLink>
        </nav>
        <p role="status" className={`save-state${saved ? ' is-saved' : ''}`}>{saved && <Icon name="check" />}{saved ? t.saved : t.waiting}</p>
        <Link className="plain-link" to="/">{t.backToPlaying}</Link>
      </header>
      {__DEMO__ && <p className="next-step">{t.demo}</p>}
      <p role="status" className="notice">{(state as { notice?: string } | null)?.notice}</p>
      <main className="plain-body" ref={page}><Outlet /></main>
    </div>
  )
}
