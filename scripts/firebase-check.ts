import assert from 'node:assert/strict'
import { initializeApp, deleteApp } from 'firebase/app'
import { connectAuthEmulator, createUserWithEmailAndPassword, deleteUser, getAuth, signInWithEmailAndPassword } from 'firebase/auth'
import { connectFirestoreEmulator, deleteDoc, doc, getDocFromServer, initializeFirestore, setDoc, terminate } from 'firebase/firestore'
import { demoAuthUrl, demoFirestore, demoProject } from '../src/data/firebaseDemo'

function openSession(label: string) {
  const app = initializeApp({ projectId: demoProject, apiKey: 'emulator-only' }, label)
  const auth = getAuth(app)
  const db = initializeFirestore(app, { experimentalForceLongPolling: true })
  connectAuthEmulator(auth, demoAuthUrl, { disableWarnings: true })
  connectFirestoreEmulator(db, demoFirestore.host, demoFirestore.port)
  return { auth, db, app }
}

const owner = openSession('owner')
const other = openSession('other')
try {
  const seed = await signInWithEmailAndPassword(owner.auth, 'taraftar@example.invalid', 'KartalDemo-2026')
  const ownPath = ['users', seed.user.uid, 'orders', 'ornek-siparis'] as const
  const sample = await getDocFromServer(doc(owner.db, ...ownPath))
  assert.equal(sample.data()?.status, 'confirmed')

  const email = 'test-' + crypto.randomUUID() + '@example.invalid'
  const { user } = await createUserWithEmailAndPassword(other.auth, email, 'YerelTest-2026')
  const cart = doc(other.db, 'carts', user.uid)
  try {
    await assert.rejects(getDocFromServer(doc(other.db, ...ownPath)), { code: 'permission-denied' })
    await setDoc(cart, { items: [], bagRequested: false })
    assert.equal((await getDocFromServer(cart)).data()?.bagRequested, false)
    await assert.rejects(setDoc(doc(other.db, 'carts', seed.user.uid), { items: [], bagRequested: false }), { code: 'permission-denied' })
  } finally {
    await deleteDoc(cart)
    await deleteUser(user)
  }
  console.log('Örnek sipariş okundu; kullanıcılar arası okuma ve yazma reddedildi.')
} finally {
  await Promise.all([owner, other].map(async ({ app, db }) => { await terminate(db); await deleteApp(app) }))
}
