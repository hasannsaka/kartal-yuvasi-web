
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
const visitor = openSession('visitor')
const denied = { code: 'permission-denied' }
try {
  const seed = await signInWithEmailAndPassword(owner.auth, 'taraftar@example.invalid', 'KartalDemo-2026')
  const ownerId = seed.user.uid
  const order = await getDocFromServer(doc(owner.db, 'users', ownerId, 'orders', 'ornek-siparis'))
  assert.equal(order.data()?.status, 'confirmed')
  const profile = doc(owner.db, 'users', ownerId)
  assert.equal((await getDocFromServer(profile)).data()?.name, 'Örnek Taraftar')
  assert.ok((await getDocFromServer(doc(owner.db, 'users', ownerId, 'addresses', 'ornek-adres'))).exists())
  await assert.rejects(getDocFromServer(doc(visitor.db, 'users', ownerId)), denied)

  const email = 'test-' + crypto.randomUUID() + '@example.invalid'
  const { user } = await createUserWithEmailAndPassword(other.auth, email, 'YerelTest-2026')
  const cart = doc(other.db, 'carts', user.uid)
  const favorites = doc(other.db, 'favorites', user.uid)
  const address = doc(other.db, 'users', user.uid, 'addresses', 'teslim-test-adres')
  const productSlug = 'erkek-ic-saha-forma-ka-0001'
  const review = doc(other.db, 'reviews', user.uid + '_' + productSlug)
  try {
    await assert.rejects(getDocFromServer(doc(other.db, 'users', ownerId)), denied)
    await assert.rejects(getDocFromServer(doc(other.db, 'users', ownerId, 'orders', 'ornek-siparis')), denied)
    await assert.rejects(getDocFromServer(doc(other.db, 'users', ownerId, 'addresses', 'ornek-adres')), denied)
    await assert.rejects(getDocFromServer(doc(other.db, 'favorites', ownerId)), denied)
    await assert.rejects(setDoc(doc(other.db, 'carts', ownerId), { items: [], bagRequested: false }), denied)

    await setDoc(cart, { items: [], bagRequested: false })
    assert.equal((await getDocFromServer(cart)).data()?.bagRequested, false)
    await setDoc(favorites, { codes: ['KA-0001'] })
    assert.deepEqual((await getDocFromServer(favorites)).data()?.codes, ['KA-0001'])
    const details = {
      id: address.id, label: 'Denetim adresi', name: 'Örnek Kullanıcı', city: 'İstanbul',
      district: 'Beşiktaş', line: 'Örnek Sokak 10', postalCode: '34353',
    }
    await assert.rejects(setDoc(address, { ...details, postalCode: 'xx' }), denied)
    await setDoc(address, details)
    assert.equal((await getDocFromServer(address)).data()?.postalCode, '34353')

    const feedback = { id: review.id, uid: user.uid, productSlug, author: 'Örnek Kullanıcı', text: 'Forma denetim yorumu.', rating: 4, createdAt: Date.now() }
    await assert.rejects(setDoc(review, { ...feedback, rating: 6 }), denied)
    await setDoc(review, feedback)
    assert.equal((await getDocFromServer(doc(visitor.db, 'reviews', review.id))).data()?.rating, 4)
    await assert.rejects(deleteDoc(doc(owner.db, 'reviews', review.id)), denied)
  } finally {
    await Promise.all([cart, favorites, address, review].map(async reference => {
      if ((await getDocFromServer(reference)).exists()) await deleteDoc(reference)
    }))
    await deleteUser(user)
  }
  console.log('Emülatörde Auth ve altı Firestore koleksiyonu, kendi kaydına erişim, hesap izolasyonu ve herkese açık yorum okuması doğrulandı.')
} finally {
  await Promise.all([owner, other, visitor].map(async ({ app, db }) => { await terminate(db); await deleteApp(app) }))
}
