import '@fontsource-variable/atkinson-hyperlegible-next/index.css'
import '@fontsource/solway/500.css'
import '@fontsource/solway/700.css'
import '@fontsource/solway/800.css'
import { createRoot } from 'react-dom/client'
import { registerSW } from 'virtual:pwa-register'
import { App } from './app/App'
import { Fallback } from './app/Fallback'
import './styles/base.css'
import './styles/play.css'
import './styles/table.css'
import './styles/parent.css'

// A new version waits until the site is next opened, so it never interrupts a session.
registerSW()

createRoot(document.getElementById('root')!).render(<Fallback><App /></Fallback>)
