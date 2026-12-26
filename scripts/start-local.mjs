// Starts the site with a pretend database on this computer. Real data is never touched.
import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import { env } from './with-java.mjs'
import { seed } from './seed-emulator.mjs'

const DATA = 'emulator-data'
const children = []
const run = (command, args, extra = {}) => {
  const p = spawn(command, args, { stdio: 'inherit', env: { ...env, ...extra } })
  children.push(p)
  return p
}
const ready = async (url) => {
  for (let i = 0; i < 90; i++) {
    try { await fetch(url); return } catch { await new Promise((r) => setTimeout(r, 500)) }
  }
  throw new Error(`${url} did not start`)
}

run('npx', ['firebase', 'emulators:start', '--project', 'demo-element-tray', '--only', 'auth,firestore', '--export-on-exit', DATA, ...(existsSync(DATA) ? ['--import', DATA] : [])])
await Promise.all([ready('http://127.0.0.1:9199'), ready('http://127.0.0.1:8181')])
await seed()
run('npx', ['vite', '--port', '5180', '--strictPort'], { VITE_EMULATOR: '1' })
console.log('\nOpen http://localhost:5180  (the test PIN is in scripts/local-family.json)\n')

for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => children.forEach((c) => c.kill('SIGINT')))
