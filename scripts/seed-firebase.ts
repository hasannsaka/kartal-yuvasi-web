import { deleteApp } from 'firebase/app'
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, updateProfile } from 'firebase/auth'
import { doc, getDocFromServer, setDoc, terminate } from 'firebase/firestore'
import type { Address, Order } from '../types/commerce'
import products from '../server-api/data/products.json' with { type: 'json' }
import { firebaseCredentials, live, openSession } from './firebase-session'

const { email, password } = firebaseCredentials()
const name = 'Örnek Taraftar'
const { app, auth, db } = openSession('seed')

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
  const orderRef = doc(db, 'users', user.uid, 'orders', order.id)
  if (!(await getDocFromServer(orderRef)).exists()) await setDoc(orderRef, order)
  const savedOrder = await getDocFromServer(orderRef)
  if (savedOrder.data()?.status !== 'confirmed') throw new Error('Örnek sipariş doğrulanamadı.')
  await signOut(auth)
  console.log((live ? 'Canlı Firebase' : 'Emülatör') + ' örnek kullanıcı, adres ve sipariş doğrulandı.')
} finally {
  await terminate(db)
  await deleteApp(app)
}
