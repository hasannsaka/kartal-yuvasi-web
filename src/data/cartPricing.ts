import type { CartItem } from '../../types/commerce'
import { jerseyBasePrices, jerseyPrintFee } from './jerseyPricing.js'

export const giftPackage = {
  name: 'Beşiktaş Plastik Hediye Poşeti 32 × 45',
  price: 1
}

export function getGiftPackageTotal(item: CartItem) {
  const price = item.giftWrapPrice ?? 0
  return item.giftWrap && Number.isFinite(price) && price > 0
    ? price * item.quantity
    : 0
}

export function getCartPriceParts(item: CartItem) {
  if (typeof item.basePrice === 'number' && Number.isFinite(item.basePrice) && item.basePrice >= 0 &&
      typeof item.printFee === 'number' && Number.isFinite(item.printFee) && item.printFee >= 0 &&
      item.basePrice + item.printFee === item.price) {
    return { basePrice: item.basePrice, printFee: item.printFee }
  }

  const jerseyPrice = item.gender ? jerseyBasePrices[item.gender] : undefined
  if (jerseyPrice !== undefined && item.jerseyVariantId && (item.printName || item.printNumber) && item.price === jerseyPrice + jerseyPrintFee) {
    return { basePrice: jerseyPrice, printFee: jerseyPrintFee }
  }

  return { basePrice: item.price, printFee: 0 }
}
