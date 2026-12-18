import { categoryLocation } from './categories.js'

const tile = (id: string, title: string, image: string) => ({
  id,
  title,
  image: '/images/campaigns/' + image,
  to: categoryLocation(id)
})

export const collectionBanners = [
  tile('karaca-koleksiyonu', 'Ev ve Yaşam', 'homeware.webp'),
  tile('hediye-karti', 'Hediye Kartı', 'gift-card.webp')
]

export const categoryTiles = [
  tile('erkek', 'Erkek', 'tile-men.webp'),
  tile('kadin', 'Kadın', 'tile-women.webp'),
  tile('cocuk', 'Çocuk', 'tile-kids.webp'),
  tile('bebek', 'Bebek', 'tile-baby.webp'),
  tile('aksesuar', 'Aksesuar', 'tile-accessories.webp'),
  tile('imzali-forma', 'İmzalı Forma', 'tile-signed.webp'),
  tile('umbro', 'Tribün Koleksiyonu', 'tile-terrace.webp')
]
