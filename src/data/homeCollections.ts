import { categoryLocation } from './categories.js'

const tile = (id: string, title: string, image: string) => ({
  id,
  title,
  image: '/images/studio/' + image,
  to: categoryLocation(id)
})

export const collectionBanners = [
  tile('karaca-koleksiyonu', 'Karaca Koleksiyonu', 'piece-4.webp'),
  tile('hediye-karti', 'Hediye Kartı', 'piece-5.webp')
]

export const categoryTiles = [
  tile('erkek', 'Erkek', 'piece-7.webp'),
  tile('kadin', 'Kadın', 'piece-8.webp'),
  tile('cocuk', 'Çocuk', 'piece-10.webp'),
  tile('imzali-forma', 'İmzalı Forma', 'piece-0.webp'),
  tile('aksesuar', 'Aksesuar', 'piece-4.webp'),
  tile('bebek', 'Bebek', 'piece-6.webp'),
  tile('umbro', 'Umbro', 'piece-9.webp')
]
