export const jerseyVariants = [
  {
    id: 'home',
    name: 'İÇ SAHA',
    image: '/images/catalog/ka-0001-print.webp',
    front: '/images/catalog/ka-0001-print.webp',
    back: '/images/catalog/ka-0001-print-back.webp',
    childFront: '/images/catalog/ka-0004-print.webp',
    childBack: '/images/catalog/ka-0004-print-back.webp'
  },
  {
    id: 'away',
    name: 'DEPLASMAN',
    image: '/images/catalog/ka-0002-print.webp',
    front: '/images/catalog/ka-0002-print.webp',
    back: '/images/catalog/ka-0002-print-back.webp',
    childFront: '/images/catalog/ka-0005-print.webp',
    childBack: '/images/catalog/ka-0005-print-back.webp'
  },
  {
    id: 'third',
    name: '3. FORMA',
    image: '/images/catalog/ka-0003-print.webp',
    front: '/images/catalog/ka-0003-print.webp',
    back: '/images/catalog/ka-0003-print-back.webp',
    childFront: '/images/catalog/ka-0006-print.webp',
    childBack: '/images/catalog/ka-0006-print-back.webp'
  }
]

export const jerseySizes = {
  Erkek: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  Çocuk: ['128-137', '137-147', '147-158', '158-170']
}

export const jerseyLeagueOptions = ['Süper Lig', 'Avrupa'].map(label => ({ label, value: label }))
export const jerseyQuantityOptions = Array.from({ length: 10 }, (_, index) => ({ label: String(index + 1), value: index + 1 }))

export const jerseyPlayers = [
  { name: 'Deniz Kaya', printName: 'DENİZ', number: 10, photo: '/images/campaigns/player-deniz.webp' },
  { name: 'Ekin Aksoy', printName: 'EKİN', number: 8, photo: '/images/campaigns/player-ekin.webp' },
  { name: 'Can Uçar', printName: 'CAN', number: 19, photo: '/images/campaigns/player-can.webp' },
  { name: 'Arda Aydın', printName: 'ARDA', number: 4, photo: '/images/campaigns/player-arda.webp' },
]

export function sanitizeJerseyNumber(value: string) {
  return value.replace(/[^0-9]/g, '').slice(0, 2)
}
