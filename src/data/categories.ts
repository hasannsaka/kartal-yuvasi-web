import type { Category, CategoryLink } from '../../types/commerce'

export const slugify = (text: string) => text
  .toLocaleLowerCase('tr-TR')
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .replace(/ı/g, 'i')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '')

function link(text: string, slug = slugify(text)) {
  return { text, slug }
}

function group(text: string, ...items: string[]) {
  return { ...link(text), children: items.map(item => link(item)) }
}

export const quickLinks: CategoryLink[] = [
  link('Öne Çıkanlar'),
  link('Yeni Ürünler'),
  link('Hediyelik Eşya'),
  link('İndirimli')
]

export const categories: Category[] = [
  {
    ...link('FUTBOL'),
    nike: true,
    tiles: [
      {
        ...group('Maç Ürünleri', 'Forma'),
        image: '/images/studio/piece-3.webp'
      },
      {
        ...group('Kamp & Antrenman', 'Sweatshirt', 'Tek Alt'),
        image: '/images/studio/piece-9.webp'
      }
    ]
  },
  {
    ...link('ERKEK'),
    image: '/images/studio/piece-7.webp',
    groups: [
      group('Maç Ürünleri', 'Forma', 'Konç'),
      group('Giyim', 'T-shirt', 'Sweatshirt', 'Mont / Ceket', 'Yağmurluk', 'Atlet', 'Tek Alt', 'Şort', 'Deniz Şortu', 'Basketbol'),
      group('Aksesuar', 'Atkı', 'Şapka', 'Bere', 'Kol Saati', 'Kravat')
    ]
  },
  {
    ...link('KADIN'),
    image: '/images/studio/piece-8.webp',
    groups: [
      group('Maç Ürünleri', 'Forma'),
      group('Giyim', 'T-shirt', 'Sweatshirt', 'Mont / Ceket', 'Tek Alt'),
      group('Aksesuar', 'Atkı', 'Bere')
    ]
  },
  {
    ...link('ÇOCUK'),
    image: '/images/studio/piece-10.webp',
    groups: [
      group('Maç Ürünleri', 'Forma', 'Şort'),
      group('Kamp/antrenman', 'T-shirt', 'Tek Alt', 'Sweatshirt'),
      group('Giyim', 'Deniz Şortu', 'Terlik', 'T-shirt', 'Sweatshirt', 'Eşofman Takımı', 'Tek Alt', 'Şort', 'Ayakkabı'),
      group('Aksesuar', 'Atkı&bere Seti', 'Şapka', 'Bere', 'Eldiven', 'Bileklik'),
      group('Kırtasiye', 'Çanta', 'Matara')
    ]
  },
  {
    ...link('BEBEK'),
    image: '/images/studio/piece-6.webp',
    groups: [
      group('Giyim', 'T-shirt', 'Bebek Body', 'Hastane Çıkışı', 'Şort', 'Body Set', 'Elbise', 'İkili Takım', 'Tulum'),
      group('Aksesuar')
    ]
  },
  {
    ...link('AKSESUAR'),
    image: '/images/studio/piece-4.webp',
    groups: [
      group('Aksesuar', 'Atkı&bere Seti', 'Atkı', 'Bere', 'Bileklik', 'Çanta', 'Mug', 'Termos', 'Cüzdan', 'Rozet', 'Aksesuar Anahtarlık', 'Telefon Kılıfları', 'Bayrak&flama', 'Çakmak', 'Forma Arması'),
      group('Ev Tekstili', 'Havlu', 'Uyku Seti', 'Nevresim Takımı', 'Ev & Yaşam'),
      group('Hobi & Oyuncak', 'Hobi', 'Tavla', 'Puzzle', 'Top', 'Taraftar Kartı')
    ]
  },
  {
    ...link('SEREMONİ'),
    routeName: 'ceremony'
  },
  {
    ...link('İNDİRİM'),
    sale: true
  }
]

export const collections: Category[] = [
  {
    ...link('Yeni Yıl Hediye Önerileri', 'yeni-yil-hediye-onerileri-55'),
    emptyMessage: 'Bu seçkide gösterilecek ürün bulunamadı.'
  },
  link('Sonbahar Kış'),
  link('Retro Koleksiyon'),
  link('Yansımalar', 'reflect-studio'),
  link('Ev Koleksiyonu', 'karaca-koleksiyonu'),
  { ...link('Unisex'), tiles: [group('Aksesuar', 'Atkı')] },
  link('Bez / Poşet', 'bez-poset'),
  { ...link('Erkek Antrenman Tek Alt', 'erkek-antrenman-tek-alt'), parent: 'erkek' },
  { ...link('Erkek Antrenman Sweatshirt', 'erkek-antrenman-sweatshirt'), parent: 'erkek' },
  { ...link('Hediye Kartı'), routeName: 'gift-card' },
  {
    ...link('İmzalı Forma'),
    emptyMessage: 'İmzalı formalar ayrı bir resmî koleksiyonda yer alıyor.',

  },
  link('Tribün Koleksiyonu', 'umbro')
]

export const catalogCategories = [...categories, ...collections]

const additionalCategoryItems: Record<string, Record<string, string[]>> = {
  erkek: { 'mac-urunleri': ['Şort'], giyim: ['Kazak', 'Polo T-shirt', 'Gömlek', 'Çorap'] },
  kadin: { giyim: ['Şort'] },
  cocuk: { giyim: ['Polo T-shirt'] },
  bebek: { giyim: ['Tek Alt', 'Bebek Takımı', 'Bebek Mama Önlüğü'] },
  aksesuar: { aksesuar: ['Kolye', 'Aksesuar Rozet'], 'ev-tekstili': ['Bornoz'] }
}

export function categorySections(category: Category) {
  if (!category.groups) return category.tiles ?? []
  const additions = additionalCategoryItems[category.slug]
  const groups = category.groups.map(section => {
    const items = additions?.[section.slug]
    return items ? { ...section, children: [...(section.children ?? []), ...items.map(text => link(text))] } : section
  })
  return [...groups, ...quickLinks]
}

export function categoryLocation(category: string, section = '', item = '') {
  const routeName = catalogCategories.find(entry => entry.slug === category)?.routeName
  if (routeName && !section && !item) return { name: routeName }
  return { name: 'category', params: { category, section, item } }
}
