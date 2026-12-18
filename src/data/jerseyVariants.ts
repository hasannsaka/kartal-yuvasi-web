export const jerseyVariants = [
  {
    id: 'home',
    name: 'İÇ SAHA',
    image: '/images/studio/print-0.png',
    front: '/images/studio/print-0.png',
    back: '/images/studio/print-0-back.png',
    childFront: '/images/studio/print-0.png',
    childBack: '/images/studio/print-0-back.png'
  },
  {
    id: 'away',
    name: 'DEPLASMAN',
    image: '/images/studio/print-1.png',
    front: '/images/studio/print-1.png',
    back: '/images/studio/print-1-back.png',
    childFront: '/images/studio/print-1.png',
    childBack: '/images/studio/print-1-back.png'
  },
  {
    id: 'third',
    name: '3. FORMA',
    image: '/images/studio/print-2.png',
    front: '/images/studio/print-2.png',
    back: '/images/studio/print-2-back.png',
    childFront: '/images/studio/print-2.png',
    childBack: '/images/studio/print-2-back.png'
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
