import { defineStore, type Pinia } from 'pinia'
import type { CartItem } from '../../types/commerce'
import { jerseyBasePrices, jerseyCampaign } from '../data/jerseyPricing.js'
import { getGiftPackageTotal, giftPackage } from '../data/cartPricing.js'
import { demoCoupon } from '../data/coupons.js'

export function getItemCampaignDiscount(item: CartItem) {
  if (item.jerseyVariantId !== jerseyCampaign.variantId) return 0
  if (!item.gender || !jerseyCampaign.audiences.includes(item.gender)) return 0

  return jerseyBasePrices[item.gender] * jerseyCampaign.rate * item.quantity
}

const cartStorageKey = 'kartal-yuvasi:cart:v1'
const bagStorageKey = 'kartal-yuvasi:bag:v1'
const couponStorageKey = 'kartal-yuvasi:coupon:v1'

function readCoupon() {
  try {
    return sessionStorage.getItem(couponStorageKey) === demoCoupon.code ? demoCoupon.code : ''
  } catch {
    return ''
  }
}

function readBagPreference() {
  try {
    return sessionStorage.getItem(bagStorageKey) === '1'
  } catch {
    return false
  }
}

function readCartItems(): CartItem[] {
  try {
    const items = JSON.parse(sessionStorage.getItem(cartStorageKey) ?? "[]")
    if (!Array.isArray(items)) return []

    return items.filter(item =>
      typeof item?.id === 'string' &&
      Number.isFinite(item.price) &&
      item.price >= 0 &&
      Number.isSafeInteger(item.quantity) &&
      item.quantity > 0
    )
  } catch {
    return []
  }
}

export function persistCart(pinia: Pinia, canWriteGuest: () => boolean) {
  const cart = useCartStore(pinia)

  onNuxtReady(() => {
    if (canWriteGuest()) cart.$patch({ items: readCartItems(), bagRequested: readBagPreference(), couponCode: readCoupon() })
  })
  cart.$subscribe((_mutation, { items, bagRequested, couponCode }) => {
    if (!canWriteGuest()) return
    try {
      sessionStorage.setItem(cartStorageKey, JSON.stringify(items))
      sessionStorage.setItem(bagStorageKey, bagRequested ? '1' : '0')
      sessionStorage.setItem(couponStorageKey, couponCode)
    } catch {
      // Browsing restrictions can make storage unavailable.
    }
  }, { flush: 'sync' })
}

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [] as CartItem[],
    bagRequested: false,
    couponCode: ''
  }),

  getters: {
    digitalOnly: state => state.items.length > 0 && state.items.every(item => item.giftCard && item.giftDelivery),
    couponEligible: state => state.items.some(item => !item.giftCard && item.price > getItemCampaignDiscount(item) / item.quantity),
    couponDiscount(): number {
      if (this.couponCode !== demoCoupon.code) return 0
      const eligible = this.items.reduce((sum, item) =>
        item.giftCard ? sum : sum + Math.max(0, item.price * item.quantity - getItemCampaignDiscount(item)), 0)
      return Math.round(eligible * demoCoupon.rate * 100) / 100
    },
    totalQuantity: (state) =>
      state.items.reduce(
        (sum, item) => sum + item.quantity, 0
      ),

    totalPrice: (state) =>
      state.items.reduce(
        (sum, item) => sum + item.price * item.quantity + getGiftPackageTotal(item), 0
      ),

    campaignDiscount: (state) =>
      Math.round(
        state.items.reduce(
          (sum, item) => sum + getItemCampaignDiscount(item),
          0
        ) * 100
      ) / 100,

    finalPrice(): number {
      return Math.round(
        (this.totalPrice - this.campaignDiscount - this.couponDiscount) * 100
      ) / 100
    }
  },

  actions: {
    readGuestItems: readCartItems,
    readGuestBag: readBagPreference,
    readGuestCoupon: readCoupon,
    applyCoupon(value: string) {
      if (value.trim().toUpperCase() !== demoCoupon.code) return 'Bu indirim kodu bulunamadı.'
      if (!this.couponEligible) return 'Kuponu kullanmak için sepetinize bir ürün ekleyin. Hediye kartları indirime dahil değildir.'
      this.couponCode = demoCoupon.code
      return ''
    },
    clearGuest() {
      try {
        sessionStorage.removeItem(cartStorageKey)
        sessionStorage.removeItem(bagStorageKey)
        sessionStorage.removeItem(couponStorageKey)
      } catch { /* Storage may be unavailable. */ }
    },
    addItem(product: Omit<CartItem, 'quantity'> & { quantity?: number }) {
      const quantity = Number(product.quantity ?? 1)

      if (!Number.isSafeInteger(quantity) || quantity < 1) {
        return
      }

      const count = Math.min(quantity, 100 - this.items.length)
      for (let i = 0; i < count; i++) {
        this.items.push({
          ...product,
          productId: product.productId ?? product.id,
          id: crypto.randomUUID(),
          quantity: 1,
          giftWrap: false,
          giftWrapPrice: 0
        })
      }
    },

    duplicateItem(id: string) {
      const item = this.items.find(item => item.id === id)

      if (item) {
        this.addItem({
          ...item,
          quantity: 1
        })
      }
    },

    decreaseQuantity(id: string) {
      const item = this.items.find(item => item.id === id)

      if (item && item.quantity > 1) {
        item.quantity--
      } else if (item) {
        this.removeItem(id)
      }
    },

    removeItem(id: string) {
      this.items = this.items.filter(item => item.id !== id)
      if (!this.items.length) {
        this.bagRequested = false
        this.couponCode = ''
      }
    },

    setGiftWrap(id: string, enabled: boolean) {
      const item = this.items.find(item => item.id === id)
      if (!item || item.giftCard) return
      item.giftWrap = enabled
      item.giftWrapPrice = enabled ? giftPackage.price : 0
    },

    clearCart() {
      this.items = []
      this.bagRequested = false
      this.couponCode = ''
    }
  }
})
