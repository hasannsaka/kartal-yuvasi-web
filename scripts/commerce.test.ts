import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createPinia } from 'pinia'
import { getCartPriceParts, getGiftPackageTotal, getItemCampaignDiscount, readValidCartItems } from '../src/data/cartPricing'
import { getCatalogDiscount, isValidPrice } from '../src/data/money'
import { useCartStore } from '../src/stores/cart'
import { useFavoritesStore } from '../src/stores/favorites'
import { sanitizeJerseyNumber } from '../src/data/jerseyVariants'
import { findJerseyProduct } from '../src/data/productDetails'
import { jerseyPrintFee } from '../src/data/jerseyPricing'
import { useCheckoutStore } from '../src/stores/checkout'

test('indirim yalnızca geçerli ve yüksek bir eski fiyat varsa hesaplanır', () => {
  assert.equal(getCatalogDiscount(80, 100), 20)
  assert.equal(getCatalogDiscount(1850, 619), undefined)
  assert.equal(getCatalogDiscount(1450, 919), undefined)
  assert.equal(getCatalogDiscount(100, 100), undefined)
  assert.equal(getCatalogDiscount(100, undefined), undefined)
  for (const value of [0, -1, NaN, Infinity, -Infinity, '100', null, Number.MAX_VALUE]) {
    assert.equal(isValidPrice(value), false)
    assert.equal(getCatalogDiscount(value, 100), undefined)
    assert.equal(getCatalogDiscount(100, value), undefined)
  }
  assert.equal(getCatalogDiscount(99.99, 100), .01)
})

test('sepete yeni ve kayıtlı geçersiz fiyatlar alınmaz', () => {
  const cart = useCartStore(createPinia())
  for (const price of [0, -1, NaN, Infinity]) cart.addItem({ id: 'invalid', name: 'Örnek', price })
  assert.deepEqual(cart.items, [])
  const valid = { id: 'valid', name: 'Örnek', price: 25, quantity: 1 }
  assert.deepEqual(readValidCartItems([null, { ...valid, price: '25' }, { ...valid, price: 0 }, valid]), [valid])
})

test('sepet adet, hediye paketi ve indirim toplamını günceller', () => {
  const cart = useCartStore(createPinia())
  cart.addItem({ id: 'sample', name: 'Örnek forma', price: 6749, quantity: 2,
    basePrice: 6099, printFee: 650, jerseyVariantId: 'away', gender: 'Erkek' })
  assert.equal(cart.totalQuantity, 2)
  assert.equal(cart.campaignDiscount, 3049.5)
  assert.notEqual(cart.items[0].id, cart.items[1].id)
  assert.deepEqual(getCartPriceParts(cart.items[0]), { basePrice: 6099, printFee: 650 })
  cart.setGiftWrap(cart.items[0].id, true)
  assert.equal(getGiftPackageTotal(cart.items[0]), 1)
  assert.equal(cart.finalPrice, 10449.5)
  cart.removeItem(cart.items[0].id)
  assert.equal(cart.totalQuantity, 1)
  cart.clearCart()
  assert.equal(cart.finalPrice, 0)
})

test('favori ve forma numarası girdisi beklenen sonuçları verir', () => {
  const favorites = useFavoritesStore(createPinia())
  favorites.toggle('F001')
  assert.deepEqual(favorites.codes, ['F001'])
  favorites.toggle('F001')
  assert.deepEqual(favorites.codes, [])
  assert.equal(sanitizeJerseyNumber('x09z7'), '09')
})

test('kupon, paket ücreti ve dijital kart dışındaki ürünlere kampanya sonrası uygulanır', () => {
  const cart = useCartStore(createPinia())
  cart.addItem({ id: 'gift', name: 'Örnek kart', price: 1000, giftCard: true,
    giftDelivery: { sender: 'Örnek Gönderen', recipient: 'Örnek Alıcı', email: 'alici@example.invalid', date: '2099-01-01', note: '' } })
  assert.equal(cart.digitalOnly, true)
  assert.match(cart.applyCoupon('ATOLYE10'), /Hediye kartları/)
  cart.addItem({ id: 'shirt', name: 'Örnek forma', price: 6749, basePrice: 6099, printFee: 650, jerseyVariantId: 'away', gender: 'Erkek' })
  cart.setGiftWrap(cart.items[1].id, true)
  assert.equal(cart.digitalOnly, false)
  assert.equal(cart.applyCoupon('  atolye10  '), '')
  assert.equal(cart.couponDiscount, 522.43)
  assert.equal(cart.finalPrice, 5702.82)
  cart.removeItem(cart.items[1].id)
  assert.equal(cart.digitalOnly, true)
  assert.equal(cart.couponDiscount, 0)
  cart.clearCart()
  assert.equal(cart.couponCode, '')
})

test('güncel basılmış formalar, hediye kartı, paket ve kargo sipariş toplamını doğru oluşturur', () => {
  const pinia = createPinia()
  const cart = useCartStore(pinia)
  const checkout = useCheckoutStore(pinia)
  const jersey = findJerseyProduct('Erkek', 'away')
  assert.ok(jersey)
  assert.equal(jersey.price, 1850)
  assert.equal(getItemCampaignDiscount({ ...jersey, quantity: 1 }), 462.5)
  cart.addItem({ ...jersey, basePrice: jersey.price, printFee: jerseyPrintFee, price: jersey.price + jerseyPrintFee, quantity: 2 })
  assert.deepEqual(getCartPriceParts(cart.items[0]), { basePrice: 1850, printFee: 650 })
  assert.deepEqual(getCartPriceParts({ ...cart.items[0], price: 6749, basePrice: undefined, printFee: undefined, printName: 'Örnek' }),
    { basePrice: 6099, printFee: 650 })
  const legacy = { ...cart.items[0], price: 6749, basePrice: 6099, printFee: 650 }
  assert.deepEqual(readValidCartItems([legacy]), [cart.items[0]])
  assert.equal(legacy.price, 6749)
  cart.setGiftWrap(cart.items[0].id, true)
  cart.addItem({ id: 'gift', name: 'Örnek dijital kart', price: 1000, giftCard: true })
  assert.equal(cart.totalQuantity, 3)
  assert.equal(cart.totalPrice, 6001)
  assert.equal(cart.campaignDiscount, 925)
  assert.equal(cart.applyCoupon('ATOLYE10'), '')
  assert.equal(cart.couponDiscount, 407.5)
  assert.equal(cart.finalPrice, 4668.5)
  assert.equal(checkout.shippingPrice, 0)
  checkout.shipping = 'express'
  assert.equal(cart.finalPrice + checkout.shippingPrice, 4747.5)
})
