// Creates the family login in the pretend database. Safe to run again: a PIN changed while testing goes back to the test PIN.
import { readFileSync } from 'node:fs'

const { login, pin, familyId } = JSON.parse(readFileSync(new URL('./local-family.json', import.meta.url)))
const AUTH = 'http://127.0.0.1:9199/identitytoolkit.googleapis.com/v1/accounts'
const DOCS = 'http://127.0.0.1:8181/v1/projects/demo-element-tray/databases/(default)/documents'
const post = (url, body, method = 'POST') =>
  fetch(url, { method, headers: { 'Content-Type': 'application/json', Authorization: 'Bearer owner' }, body: JSON.stringify(body) }).then((r) => r.json())

export async function seed(email = login, family = familyId) {
  const credentials = { email, password: pin, returnSecureToken: true }
  let user = await post(`${AUTH}:signUp?key=demo`, credentials)
  if (!user.localId) user = await post(`${AUTH}:signInWithPassword?key=demo`, credentials)
  if (!user.localId) {
    const admin = AUTH.replace('/v1/accounts', '/v1/projects/demo-element-tray/accounts')
    const known = (await post(`${admin}:lookup`, { email: [email] })).users?.[0]
    if (known) user = await post(`${admin}:update`, { localId: known.localId, password: pin })
  }
  if (!user.localId) throw new Error(JSON.stringify(user))
  await post(`${DOCS}/access/${user.localId}`, { fields: { familyId: { stringValue: family } } }, 'PATCH')
  return user.localId
}

if (process.argv[1]?.endsWith('seed-emulator.mjs')) console.log('Family login ready:', await seed())
