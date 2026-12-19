import { existsSync } from 'node:fs'
import { initializeApp } from 'firebase/app'
import { connectAuthEmulator, getAuth } from 'firebase/auth'
import { connectFirestoreEmulator, initializeFirestore } from 'firebase/firestore'
import { demoAuthUrl, demoFirestore, demoProject } from '../src/data/firebaseDemo'

export const live = process.argv.includes('--live')
if (live && existsSync('.env')) process.loadEnvFile('.env')

export function firebaseCredentials() {
  if (!live) return { email: 'taraftar@example.invalid', password: 'KartalDemo-2026' }

  const email = process.env.KARTAL_FIREBASE_TEST_EMAIL
  const password = process.env.KARTAL_FIREBASE_TEST_PASSWORD
  if (!email || !password) throw new Error('Canlı örnek hesap için yerel test kimlik bilgileri gerekli.')
  return { email, password }
}

export function openSession(label: string) {
  const projectId = live ? process.env.NUXT_PUBLIC_FIREBASE_PROJECT_ID : demoProject
  const apiKey = live ? process.env.NUXT_PUBLIC_FIREBASE_API_KEY : 'emulator-only'
  const appId = live ? process.env.NUXT_PUBLIC_FIREBASE_APP_ID : demoProject
  const authDomain = live ? process.env.NUXT_PUBLIC_FIREBASE_AUTH_DOMAIN : undefined
  if (live && (projectId !== 'kartal-yuvasi-ders' || !apiKey || !appId || !authDomain
    || process.env.NUXT_PUBLIC_FIREBASE_EMULATORS !== 'false')) {
    throw new Error('Canlı denetim için kartal-yuvasi-ders yapılandırması ve emülatörün kapalı olması gerekli.')
  }

  const app = initializeApp({ projectId, apiKey, appId, authDomain }, label)
  const auth = getAuth(app)
  const db = initializeFirestore(app, live ? {} : { experimentalForceLongPolling: true })
  if (!live) {
    connectAuthEmulator(auth, demoAuthUrl, { disableWarnings: true })
    connectFirestoreEmulator(db, demoFirestore.host, demoFirestore.port)
  }
  return { app, auth, db }
}
