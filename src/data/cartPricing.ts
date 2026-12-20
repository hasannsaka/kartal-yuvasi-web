import type { CartItem } from '../../types/commerce'
import { legacyJerseyBasePrices, jerseyCampaign, jerseyPrintFee } from './jerseyPricing.js'
import { isValidPrice, toCents } from './money.js'
import { findJerseyProduct } from './productDetails.js'

export const giftPackage = {
  name: 'Atölye Hediye Paketi',
  price: 1
}

export function getGiftPackageTotal(item: CartItem) {
  const price = item.giftWrapPrice ?? 0
  return !item.giftCard && item.giftWrap && isValidPrice(price)
    ? toCents(price) * item.quantity / 100
    : 0
}

export function getCartPriceParts(item: CartItem) {
  if (isValidPrice(item.basePrice) && typeof item.printFee === 'number' &&
      (item.printFee === 0 || isValidPrice(item.printFee)) &&
      toCents(item.basePrice) + toCents(item.printFee) === toCents(item.price)) {
    return { basePrice: item.basePrice, printFee: item.printFee }
  }

  const jerseyPrice = item.gender ? legacyJerseyBasePrices[item.gender] : undefined
  if (jerseyPrice !== undefined && item.jerseyVariantId && (item.printName || item.printNumber) && item.price === jerseyPrice + jerseyPrintFee) {
    return { basePrice: jerseyPrice, printFee: jerseyPrintFee }
  }

  return { basePrice: item.price, printFee: 0 }
}

export function getItemCampaignCents(item: CartItem) {
  if (item.giftCard || item.jerseyVariantId !== jerseyCampaign.variantId ||
      !item.gender || !jerseyCampaign.audiences.includes(item.gender) || !isValidPrice(item.price)) return 0

  return Math.round(toCents(getCartPriceParts(item).basePrice) * jerseyCampaign.rate) * item.quantity
}

export function getItemCampaignDiscount(item: CartItem) {
  return getItemCampaignCents(item) / 100
}

export function readValidCartItems(value: unknown): CartItem[] {
  if (!Array.isArray(value)) return []
  return value
    .filter((item): item is CartItem =>
      typeof item?.id === 'string' && isValidPrice(item.price) &&
      Number.isSafeInteger(item.quantity) && item.quantity > 0)
    .map(item => {
      if (item.giftCard || !item.gender || !item.jerseyVariantId) return item
      const prices = getCartPriceParts(item)
      if (prices.basePrice !== legacyJerseyBasePrices[item.gender]) return item
      const product = findJerseyProduct(item.gender, item.jerseyVariantId)
      if (!product || (item.productId !== product.id && item.slug !== product.slug)) return item

      return {
        ...item,
        basePrice: product.price,
        printFee: prices.printFee,
        price: (toCents(product.price) + toCents(prices.printFee)) / 100,
      }
    })
}
