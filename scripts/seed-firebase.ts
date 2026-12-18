import { initializeApp } from 'firebase/app'
import { connectAuthEmulator, createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, updateProfile } from 'firebase/auth'
import { connectFirestoreEmulator, doc, initializeFirestore, setDoc, terminate } from 'firebase/firestore'
import type { Address, Order } from '../types/commerce'
import products from '../server-api/data/products.json' with { type: 'json' }

const projectId = 'demo-kartal-yuvasi'
const email = 'taraftar@example.invalid'
const password = 'KartalDemo-2026'
const name = 'Örnek Taraftar'
const app = initializeApp({ projectId, apiKey: 'emulator-only' })
const auth = getAuth(app)
const db = initializeFirestore(app, { experimentalForceLongPolling: true })
connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true })
connectFirestoreEmulator(db, '127.0.0.1', 8080)

try {
  const credential = await createUserWithEmailAndPassword(auth, email, password).catch(async (error: unknown) => {
    if (typeof error !== 'object' || !error || !('code' in error) || error.code !== 'auth/email-already-in-use') throw error
    return signInWithEmailAndPassword(auth, email, password)
  })
  const { user } = credential
  await updateProfile(user, { displayName: name })
  const address: Address = { id: 'ornek-adres', name, label: 'Örnek ev', city: 'İstanbul', district: 'Beşiktaş', line: 'Örnek Mahallesi 10', postalCode: '34353' }
  const product = products[0]
  const order: Order = {
    id: 'ornek-siparis', createdAt: Date.UTC(2026, 0, 5), total: product.price, status: 'confirmed',
    shipping: 'standard', address,
    items: [{ id: 'ornek-urun', productId: product.id, name: product.name, price: product.price, quantity: 1, slug: product.slug, image: product.image }],
  }
  await setDoc(doc(db, 'users', user.uid), { name, email })
  await setDoc(doc(db, 'users', user.uid, 'addresses', address.id), address)
  try {
    await setDoc(doc(db, 'users', user.uid, 'orders', order.id), order)
  } catch (error) {
    const { getDoc } = await import('firebase/firestore')
    if (!(await getDoc(doc(db, 'users', user.uid, 'orders', order.id))).exists()) throw error
  }
  console.log('Örnek kullanıcı, adres ve sipariş hazır.')
} finally {
  await terminate(db)
}
