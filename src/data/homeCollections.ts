import { categoryLocation } from './categories.js'

const tile = (id: string, title: string, image: string) => ({
  id,
  title,
  image: '/images/studio/' + image,
  to: categoryLocation(id)
})

export const collectionBanners = [
  tile('karaca-koleksiyonu', 'Ev ve Yaşam', 'hero-tribun.webp'),
  tile('hediye-karti', 'Hediye Kartı', 'gift-card.webp')
]

export const categoryTiles = [
  tile('erkek', 'Erkek', 'piece-7.webp'),
  tile('kadin', 'Kadın', 'piece-4.webp'),
  tile('cocuk', 'Çocuk', 'piece-14.webp'),
  tile('imzali-forma', 'İmzalı Forma', 'piece-0.webp'),
  tile('aksesuar', 'Aksesuar', 'piece-15.webp'),
  tile('bebek', 'Bebek', 'piece-9.webp'),
  tile('umbro', 'Tribün Koleksiyonu', 'piece-1.webp')
]
