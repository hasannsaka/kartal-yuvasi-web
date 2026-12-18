import { initializeApp, getApps } from 'firebase/app'
import { connectAuthEmulator, getAuth } from 'firebase/auth'
import { connectFirestoreEmulator, initializeFirestore, getFirestore } from 'firebase/firestore'
import { useAuthStore } from '~/src/stores/auth'
import { useCartStore } from '~/src/stores/cart'
import { useFavoritesStore } from '~/src/stores/favorites'
import { useUiStore } from '~/src/stores/ui'

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig().public
  const emulated = String(config.firebaseEmulators) === 'true'
  const session = useAuthStore()
  if (!emulated && !(config.firebaseApiKey && config.firebaseProjectId && config.firebaseAppId)) {
    session.available = false
    session.ready = true
    return
  }
  const existing = getApps().find(app => app.name === 'kartal-store')
  const app = existing ?? initializeApp(emulated ? {
    apiKey: 'emulator-only', projectId: 'demo-kartal-yuvasi', appId: 'demo-kartal-yuvasi',
  } : {
    apiKey: config.firebaseApiKey, authDomain: config.firebaseAuthDomain,
    projectId: config.firebaseProjectId, appId: config.firebaseAppId,
  }, 'kartal-store')
  const auth = getAuth(app)
  const db = emulated && !existing ? initializeFirestore(app, { experimentalForceLongPolling: true }) : getFirestore(app)
  if (emulated && !existing) {
    connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true })
    connectFirestoreEmulator(db, '127.0.0.1', 8080)
  }
  const cart = useCartStore()
  const favorites = useFavoritesStore()
  const ui = useUiStore()
  session.connect(auth, db, cart, favorites, ui)
})
