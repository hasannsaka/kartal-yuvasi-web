import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createPinia } from 'pinia'
import { getCartPriceParts, getGiftPackageTotal } from '../src/data/cartPricing'
import { useCartStore } from '../src/stores/cart'
import { useFavoritesStore } from '../src/stores/favorites'
import { sanitizeJerseyNumber } from '../src/composables/useJerseyPrint'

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
