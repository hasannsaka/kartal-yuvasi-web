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
  { name: 'Orkun Kökçü', printName: 'ORKUN KÖKÇÜ', number: 10, photo: '/images/studio/player.png' },
  { name: 'Dusan Vlahović', printName: 'VLAHOVIĆ', number: 28, photo: '/images/studio/player.png' },
  { name: 'Leandro Trossard', printName: 'TROSSARD', number: 19, photo: '/images/studio/player.png' },
  { name: 'Wilfred Onyinye Ndidi', printName: 'NDIDI', number: 4, photo: '/images/studio/player.png' },
  { name: 'Semih Kılıçsoy', printName: 'SEMİH', number: 90, photo: '/images/studio/player.png' },
  { name: 'Alexander Nübel', printName: 'NÜBEL', number: 1, photo: '/images/studio/player.png' },
  { name: 'İlhan Fakılı', printName: 'İ.FAKILI', number: 29, photo: '/images/studio/player.png' },
  { name: 'Vaclav Cerny', printName: 'CERNY', number: 18, photo: '/images/studio/player.png' },
  { name: 'Yasin Özcan', printName: 'YASİN', number: 58, photo: '/images/studio/player.png' },
  { name: 'Rıdvan Yılmaz', printName: 'RIDVAN', number: 33, photo: '/images/studio/player.png' },
  { name: 'Mustafa Erhan Hekimoğlu', printName: 'M.HEKİMOĞLU', number: 23, photo: '/images/studio/player.png' },
  { name: 'Salih Özcan', printName: 'ÖZCAN', number: 6, photo: '/images/studio/player.png' },
  { name: 'Kassoum Ouattara', printName: 'K.OUATTARA', number: 11, photo: '/images/studio/player.png' },
  { name: 'Ernest Poku', printName: 'POKU', number: 17, photo: '/images/studio/player.png' },
  { name: 'Junior Olaitan', printName: 'ISHOLA JR', number: 15, photo: '/images/studio/player.png' },
  { name: 'Emmanuel Agbadou', printName: 'AGBADOU', number: 12, photo: '/images/studio/player.png' },
  { name: 'Taylan Bulut', printName: 'TAYLAN', number: 22, photo: '/images/studio/player.png' },
  { name: 'Fabio Miretti', printName: 'MIRETTI', number: 21, photo: '/images/studio/player.png' },
  { name: 'Hyeongyu Oh', printName: 'OH', number: 9, photo: '/images/studio/player.png' },
  { name: 'Doğan Alemdar', printName: 'ALEMDAR', number: 80, photo: '/images/studio/player.png' },
  { name: 'Amir Murillo', printName: 'MURILLO', number: 62, photo: '/images/studio/player.png' },
  { name: 'Tiago Djalo', printName: 'TIAGO DJALO', number: 35, photo: '/images/studio/player.png' },
  { name: 'Milot Rashica', printName: 'RASHICA', number: 7, photo: '/images/studio/player.png' },
  { name: 'Emre Bilgin', printName: 'EMRE', number: 99, photo: '/images/studio/player.png' },
  { name: 'Emirhan Topçu', printName: 'TOPÇU', number: 53, photo: '/images/studio/player.png' },
  { name: 'Emir Yaşar', printName: 'EMİR', number: 96, photo: '/images/studio/player.png' },
  { name: 'Kartal Kayra Yılmaz', printName: 'KARTAL', number: 8, photo: '/images/studio/player.png' },
  { name: 'Mustafa Azem Yortaç', printName: 'AZEM', number: 63, photo: '/images/studio/player.png' },
  { name: 'Cumali Gürsel', printName: 'CUMALİ', number: 65, photo: '/images/studio/player.png' },
  { name: 'Ozan Sevim', printName: 'OZAN', number: 66, photo: '/images/studio/player.png' },
  { name: 'Ahmet Sami Bircan', printName: 'AHMET SAMİ', number: 70, photo: '/images/studio/player.png' }
]
