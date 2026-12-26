import { initializeApp } from 'firebase/app'
import { connectAuthEmulator, indexedDBLocalPersistence, initializeAuth, type Auth } from 'firebase/auth'
import { connectFirestoreEmulator, initializeFirestore, persistentLocalCache, persistentMultipleTabManager, type Firestore } from 'firebase/firestore'

const env = import.meta.env
const config = __TEST_MODE__
  ? { apiKey: 'demo', projectId: 'demo-element-tray', appId: 'demo' }
  : { apiKey: env.VITE_FIREBASE_API_KEY, authDomain: env.VITE_FIREBASE_AUTH_DOMAIN, projectId: env.VITE_FIREBASE_PROJECT_ID, appId: env.VITE_FIREBASE_APP_ID }

/** Browser tests give each test its own pretend family, so they can run side by side. */
export const FAMILY_LOGIN: string = __TEST_MODE__ ? (localStorage.getItem('element-tray:test-login') ?? __TEST_LOGIN__) : (env.VITE_FAMILY_LOGIN ?? '')
export const isConfigured = !!(config.apiKey && config.projectId && FAMILY_LOGIN)

let services: { auth: Auth; db: Firestore } | null = null

export function firebase() {
  if (services) return services
  const app = initializeApp(config)
  const auth = initializeAuth(app, { persistence: indexedDBLocalPersistence })
  // The offline copy is off by default on the web. This turns it on, for every open tab.
  const db = initializeFirestore(app, { localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }) })
  if (__TEST_MODE__) {
    connectAuthEmulator(auth, 'http://127.0.0.1:9199', { disableWarnings: true })
    connectFirestoreEmulator(db, '127.0.0.1', 8181)
  }
  services = { auth, db }
  return services
}
