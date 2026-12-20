const lira = new Intl.NumberFormat('tr-TR', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
})

export function formatPrice(amount: number) {
  return lira.format(amount) + ' ₺'
}

export function toCents(amount: number) {
  return Math.round(amount * 100)
}

export function isValidPrice(amount: unknown): amount is number {
  return typeof amount === 'number' && Number.isSafeInteger(toCents(amount)) && toCents(amount) > 0
}

export function getCatalogDiscount(price: unknown, oldPrice: unknown) {
  if (!isValidPrice(price) || !isValidPrice(oldPrice)) return undefined

  const current = toCents(price)
  const previous = toCents(oldPrice)
  return previous > current ? (previous - current) / previous * 100 : undefined
}
