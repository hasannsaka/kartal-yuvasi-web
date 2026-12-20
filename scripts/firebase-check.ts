import assert from 'node:assert/strict'
import { deleteApp } from 'firebase/app'
import { createUserWithEmailAndPassword, deleteUser, signInWithEmailAndPassword, signOut } from 'firebase/auth'
import { deleteDoc, doc, getDocFromServer, setDoc, terminate, updateDoc } from 'firebase/firestore'
import type { Order, ReturnRequest, SupportMessage } from '../types/commerce'
import { firebaseCredentials, live, openSession } from './firebase-session'

const { email, password } = firebaseCredentials()
const owner = openSession('owner')
const other = openSession('other')
const visitor = openSession('visitor')
const denied = { code: 'permission-denied' }
try {
  const seed = await signInWithEmailAndPassword(owner.auth, email, password)
  const ownerId = seed.user.uid
  const order = await getDocFromServer(doc(owner.db, 'users', ownerId, 'orders', 'ornek-siparis'))
  assert.equal(order.data()?.status, 'confirmed')
  const profile = doc(owner.db, 'users', ownerId)
  assert.equal((await getDocFromServer(profile)).data()?.name, 'Örnek Taraftar')
  assert.ok((await getDocFromServer(doc(owner.db, 'users', ownerId, 'addresses', 'ornek-adres'))).exists())
  await assert.rejects(getDocFromServer(doc(visitor.db, 'users', ownerId)), denied)

  const secondaryEmail = 'test-' + crypto.randomUUID() + '@example.invalid'
  const { user } = await createUserWithEmailAndPassword(other.auth, secondaryEmail, 'T1!' + crypto.randomUUID())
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
    await assert.rejects(getDocFromServer(doc(other.db, 'carts', ownerId)), denied)
    await assert.rejects(setDoc(doc(other.db, 'favorites', ownerId), { codes: [] }), denied)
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
    if (!live) {
      const ownOrder = { ...order.data(), id: 'return-order' } as Order
      await setDoc(doc(other.db, 'users', user.uid, 'orders', ownOrder.id), ownOrder)
      const request: ReturnRequest = { id: ownOrder.id, reason: 'Örnek neden', createdAt: Date.now(), status: 'requested' }
      const requestRef = doc(other.db, 'users', user.uid, 'returns', request.id)
      const foreignReturn = doc(owner.db, 'users', user.uid, 'returns', request.id)
      await assert.rejects(setDoc(foreignReturn, request), denied)
      await assert.rejects(setDoc(doc(other.db, 'users', user.uid, 'returns', 'none'), { ...request, id: 'none' }), denied)
      await setDoc(requestRef, request)
      await assert.rejects(getDocFromServer(foreignReturn), denied)
      await assert.rejects(updateDoc(requestRef, { reason: 'Değişiklik' }), denied)
      await updateDoc(requestRef, { status: 'cancelled' })
      assert.equal((await getDocFromServer(requestRef)).data()?.status, 'cancelled')
      const digital: Order = { id: 'digital-order', createdAt: Date.now(), total: 1000, status: 'confirmed', shipping: 'digital',
        items: [{ id: 'gift', name: 'Örnek kart', price: 1000, quantity: 1, giftCard: true }] }
      await setDoc(doc(other.db, 'users', user.uid, 'orders', digital.id), digital)
      await assert.rejects(setDoc(doc(other.db, 'users', user.uid, 'returns', digital.id), { ...request, id: digital.id }), denied)

      const message: SupportMessage = { id: 'support', subject: 'Örnek konu', body: 'Örnek mesaj', createdAt: Date.now(), read: false }
      const messageRef = doc(other.db, 'users', user.uid, 'messages', message.id)
      const foreignMessage = doc(owner.db, 'users', user.uid, 'messages', message.id)
      await setDoc(messageRef, message)
      await assert.rejects(getDocFromServer(foreignMessage), denied)
      await assert.rejects(updateDoc(foreignMessage, { read: true }), denied)
      await updateDoc(messageRef, { read: true })
      assert.equal((await getDocFromServer(messageRef)).data()?.read, true)
      await setDoc(cart, { items: [], bagRequested: false, couponCode: 'ATOLYE10' })
      assert.equal((await getDocFromServer(cart)).data()?.couponCode, 'ATOLYE10')
    }
  } finally {
    await Promise.all([cart, favorites, address, review].map(async reference => {
      if ((await getDocFromServer(reference)).exists()) await deleteDoc(reference)
    }))
    await deleteUser(user)
  }
  await signOut(owner.auth)
  assert.equal(owner.auth.currentUser, null)
  await assert.rejects(getDocFromServer(profile), denied)
  console.log((live ? 'Canlı Firebase' : 'Emülatör') + ': kayıt, giriş, çıkış, sepet, favoriler, adres, örnek sipariş, hesap izolasyonu ve herkese açık yorum doğrulandı.')
  if (!live) console.log('Emülatör: iade, mesaj, dijital sipariş ve kayıtlı kupon kuralları doğrulandı.')
} finally {
  await Promise.all([owner, other, visitor].map(async ({ app, db }) => { await terminate(db); await deleteApp(app) }))
}
