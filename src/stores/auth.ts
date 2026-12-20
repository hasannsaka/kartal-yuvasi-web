import { ref, watch } from 'vue'
import { defineStore } from 'pinia'
import {
  createUserWithEmailAndPassword, EmailAuthProvider, onAuthStateChanged, reauthenticateWithCredential,
  sendPasswordResetEmail, signInWithEmailAndPassword, signOut, updatePassword, updateProfile, type Auth,
} from 'firebase/auth'
import {
  collection, deleteDoc, doc, getDoc, getDocs, query, setDoc, updateDoc, where, writeBatch, type Firestore,
} from 'firebase/firestore'
import type { Address, CartItem, Order, ReturnRequest, Review, SupportMessage, UserProfile } from '../../types/commerce'
import { demoCoupon } from '../data/coupons'
import { readValidCartItems } from '../data/cartPricing'
import type { useCartStore } from './cart'
import type { useFavoritesStore } from './favorites'
import type { useUiStore } from './ui'

export const useAuthStore = defineStore('auth', () => {
  const ready = ref(false)
  const available = ref(false)
  const uid = ref('')
  const profile = ref<UserProfile>()
  const sessionLoadError = ref(false)
  let auth: Auth | undefined
  let db: Firestore | undefined
  let firstSession: Promise<void> = Promise.resolve()
  let pendingWrites: Promise<unknown> = Promise.resolve()
  let sessionEpoch = 0

  function services() {
    if (!auth || !db) throw new Error('Firebase yapılandırması gerekli.')
    return { auth, db }
  }

  function userData() {
    const { db } = services()
    if (!uid.value) throw new Error('Önce giriş yapın.')
    return { db, uid: uid.value }
  }

  function connect(authentication: Auth, firestore: Firestore, cart: ReturnType<typeof useCartStore>,
    favorites: ReturnType<typeof useFavoritesStore>, ui: ReturnType<typeof useUiStore>) {
    auth = authentication
    db = firestore
    available.value = true
    let synchronized = false
    let activeUid = ''
    let guestItems: CartItem[] = []
    let guestBag = false
    let guestCoupon = ''
    let guestFavorites: string[] = []
    function queue(operation: () => Promise<unknown>) {
      pendingWrites = pendingWrites.then(operation).catch(() => ui.announce('Hesap değişiklikleri eşitlenemedi.'))
    }
    cart.$subscribe((_mutation, state) => {
      if (!activeUid || !synchronized) return
      const reference = doc(firestore, 'carts', activeUid)
      const data = JSON.parse(JSON.stringify({
        items: state.items, bagRequested: state.bagRequested,
        ...(state.couponCode ? { couponCode: state.couponCode } : {}),
      })) as { items: CartItem[]; bagRequested: boolean; couponCode?: string }
      queue(() => setDoc(reference, data))
    }, { detached: true, flush: 'sync' })
    favorites.$subscribe((_mutation, state) => {
      if (!activeUid || !synchronized) return
      const reference = doc(firestore, 'favorites', activeUid)
      const codes = [...state.codes]
      queue(() => setDoc(reference, { codes }))
    }, { detached: true, flush: 'sync' })
    firstSession = new Promise(resolve => {
      onAuthStateChanged(authentication, async user => {
        const epoch = ++sessionEpoch
        const wasSignedIn = Boolean(activeUid)
        synchronized = false
        ready.value = false
        sessionLoadError.value = false
        activeUid = user?.uid ?? ''
        uid.value = activeUid
        profile.value = user ? { name: user.displayName || 'Atölye üyesi', email: user.email ?? '' } : undefined
        try {
          if (!user) {
            if (wasSignedIn) {
              cart.$patch({ items: guestItems, bagRequested: guestBag, couponCode: guestCoupon })
              favorites.codes = guestFavorites
            }
            return
          }
          if (!wasSignedIn) {
            guestItems = cart.readGuestItems()
            guestBag = cart.readGuestBag()
            guestCoupon = cart.readGuestCoupon()
            guestFavorites = favorites.readGuestFavorites()
          }
          const [savedProfile, savedCart, savedFavorites] = await Promise.all([
            getDoc(doc(firestore, 'users', user.uid)),
            getDoc(doc(firestore, 'carts', user.uid)),
            getDoc(doc(firestore, 'favorites', user.uid)),
          ])
          if (epoch !== sessionEpoch) return
          if (savedProfile.exists()) profile.value = savedProfile.data() as UserProfile
          const saved = savedCart.data() as { items?: CartItem[]; bagRequested?: boolean; couponCode?: string } | undefined
          const savedCodes = savedFavorites.data()?.codes as string[] | undefined
          const newItems = new Map([...readValidCartItems(saved?.items), ...guestItems].map(line => [line.id, line]))
          synchronized = true
          cart.$patch({
            items: [...newItems.values()].slice(0, 100),
            bagRequested: Boolean(saved?.bagRequested || guestBag),
            couponCode: guestCoupon || (saved?.couponCode === demoCoupon.code ? demoCoupon.code : ''),
          })
          favorites.codes = [...new Set([...(savedCodes ?? []), ...guestFavorites])].slice(0, 300)
          guestItems = []
          guestBag = false
          guestCoupon = ''
          guestFavorites = []
          cart.clearGuest()
          favorites.clearGuest()
        } catch {
          if (epoch === sessionEpoch) {
            sessionLoadError.value = true
            ui.announce('Hesap verileri yüklenemedi.')
          }
        } finally {
          if (epoch === sessionEpoch) {
            ready.value = true
            resolve()
          }
        }
      })
    })
  }

  async function whenReady() {
    await firstSession
    if (!ready.value) await new Promise<void>(resolve => {
      const stop = watch(ready, value => { if (value) { stop(); resolve() } })
    })
  }

  async function register(name: string, email: string, password: string) {
    const { auth, db } = services()
    const user = (await createUserWithEmailAndPassword(auth, email, password)).user
    const data = { name, email: user.email ?? email }
    await updateProfile(user, { displayName: name })
    await setDoc(doc(db, 'users', user.uid), data)
    profile.value = data
    await whenReady()
  }

  async function login(email: string, password: string) {
    await signInWithEmailAndPassword(services().auth, email, password)
    await whenReady()
  }

  async function logout() {
    await pendingWrites
    await signOut(services().auth)
    await whenReady()
  }

  function resetPassword(email: string) { return sendPasswordResetEmail(services().auth, email) }

  async function changePassword(current: string, next: string) {
    const { auth } = services()
    const user = auth.currentUser
    if (!user?.email) throw new Error('Önce giriş yapın.')
    await reauthenticateWithCredential(user, EmailAuthProvider.credential(user.email, current))
    if (auth.currentUser?.uid !== user.uid) throw new Error('Hesap oturumu değişti.')
    await updatePassword(user, next)
  }

  async function saveProfile(name: string) {
    const { db, uid } = userData()
    const user = services().auth.currentUser
    if (!user?.email) throw new Error('Oturum bulunamadı.')
    const data = { name, email: user.email }
    await setDoc(doc(db, 'users', uid), data)
    await updateProfile(user, { displayName: name })
    profile.value = data
  }

  async function addresses() {
    const { db, uid } = userData()
    return (await getDocs(collection(db, 'users', uid, 'addresses'))).docs.map(row => row.data() as Address)
  }
  function saveAddress(address: Address) {
    const { db, uid } = userData()
    return setDoc(doc(db, 'users', uid, 'addresses', address.id), address)
  }
  function removeAddress(id: string) {
    const { db, uid } = userData()
    return deleteDoc(doc(db, 'users', uid, 'addresses', id))
  }
  async function orders() {
    const { db, uid } = userData()
    return (await getDocs(collection(db, 'users', uid, 'orders'))).docs
      .map(row => row.data() as Order).sort((a, b) => b.createdAt - a.createdAt)
  }
  async function order(id: string) {
    const { db, uid } = userData()
    const data = await getDoc(doc(db, 'users', uid, 'orders', id))
    return data.exists() ? data.data() as Order : undefined
  }
  async function saveOrder(order: Order) {
    const { db, uid } = userData()
    await pendingWrites
    const batch = writeBatch(db)
    batch.set(doc(db, 'users', uid, 'orders', order.id), order)
    batch.set(doc(db, 'carts', uid), { items: [], bagRequested: false })
    await batch.commit()
  }
  async function returnRequests() {
    const { db, uid } = userData()
    return (await getDocs(collection(db, 'users', uid, 'returns'))).docs
      .map(row => row.data() as ReturnRequest).sort((a, b) => b.createdAt - a.createdAt)
  }
  function requestReturn(orderId: string, reason: string) {
    const { db, uid } = userData()
    const request: ReturnRequest = { id: orderId, reason, createdAt: Date.now(), status: 'requested' }
    return setDoc(doc(db, 'users', uid, 'returns', orderId), request)
  }
  function cancelReturn(orderId: string) {
    const { db, uid } = userData()
    return updateDoc(doc(db, 'users', uid, 'returns', orderId), { status: 'cancelled' })
  }
  async function messages() {
    const { db, uid } = userData()
    return (await getDocs(collection(db, 'users', uid, 'messages'))).docs
      .map(row => row.data() as SupportMessage).sort((a, b) => b.createdAt - a.createdAt)
  }
  function sendMessage(id: string, subject: string, body: string) {
    const { db, uid } = userData()
    const message: SupportMessage = { id, subject, body, createdAt: Date.now(), read: false }
    return setDoc(doc(db, 'users', uid, 'messages', id), message)
  }
  function markMessageRead(id: string) {
    const { db, uid } = userData()
    return updateDoc(doc(db, 'users', uid, 'messages', id), { read: true })
  }
  async function reviews(productSlug?: string) {
    const { db } = services()
    const source = collection(db, 'reviews')
    if (!productSlug && !uid.value) return []
    return (await getDocs(query(source, productSlug ? where('productSlug', '==', productSlug) : where('uid', '==', uid.value))))
      .docs.map(row => row.data() as Review).sort((a, b) => b.createdAt - a.createdAt)
  }
  function saveReview(slug: string, text: string, rating: number) {
    const { db, uid } = userData()
    const id = uid + '_' + slug
    const review: Review = { id, uid, productSlug: slug, author: profile.value?.name ?? 'Atölye üyesi', text, rating, createdAt: Date.now() }
    return setDoc(doc(db, 'reviews', id), review)
  }
  function removeReview(id: string) {
    return deleteDoc(doc(services().db, 'reviews', id))
  }

  return { available, ready, uid, profile, sessionLoadError, connect, whenReady, register, login, logout, resetPassword, changePassword,
    saveProfile, addresses, saveAddress, removeAddress, orders, order, saveOrder, returnRequests, requestReturn, cancelReturn,
    messages, sendMessage, markMessageRead, reviews, saveReview, removeReview }
})
