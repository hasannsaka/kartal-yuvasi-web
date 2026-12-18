const lira = new Intl.NumberFormat('tr-TR', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
})

export function formatPrice(amount: number) {
  return lira.format(amount) + ' ₺'
}
