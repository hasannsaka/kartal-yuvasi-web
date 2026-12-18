const shortcutSections = {
  'one-cikan-urunler': 'one-cikanlar',
  'yeni-urunler': 'yeni-urunler',
  'hediyelik-esya': 'hediyelik-esya',
  indirim: 'indirimli'
}

const audienceSlugs = ['erkek', 'kadin', 'cocuk', 'bebek', 'aksesuar']
const accessoryPath = '/aksesuar/aksesuar'
const accessoryTypes = {
  bileklik: 'bileklik',
  canta: 'canta',
  mug: 'mug',
  rozet: 'rozet',
  kolye: 'kolye',
  'telefon-kilif': 'telefon-kiliflari',
  'bayrak-flama': 'bayrak-flama',
  cakmak: 'cakmak'
}

export const catalogRouteAliases: Record<string, string> = {
  '/aksesuar/kisisel-bakim': '/aksesuar',
  '/aksesuar/kisisel-bakim/maske': '/aksesuar',
  '/erkek/kamp-antrenman-urunleri/tek-alt': '/erkek-antrenman-tek-alt',
  '/erkek/kamp-antrenman-urunleri/sweatshirt': '/erkek-antrenman-sweatshirt',
  '/forma-lp': '/futbol/mac-urunleri/forma',
  '/kamp-antrenman': '/futbol/kamp-antrenman',
  '/retro-koleksiyonu-72': '/retro-koleksiyon',
  '/kartal-yuvasi-reflect-studio-koleksiyonu-3': '/reflect-studio',
  '/besiktas-karaca-11': '/karaca-koleksiyonu',
  '/umbro-urunleri-52': '/umbro',
  '/25130': '/bebek/giyim/elbise',
  '/erkek/mac-urunleri/basketbol': '/erkek/giyim/basketbol',
  '/erkek-hediyelik-esya': '/erkek/hediyelik-esya',
  '/kadin-hediyelik-esya': '/kadin/hediyelik-esya',
  '/bebek/giyim/bebek-tulum': '/bebek/giyim/tulum',
  '/bebek/giyim/bebek-onlugu': '/bebek/giyim/bebek-mama-onlugu',
  '/cocuk/kirtasiye/okul-cantasi': '/cocuk/kirtasiye/canta',
  '/cocuk-canta': '/cocuk/kirtasiye/canta',
  '/besiktas-havlu': '/aksesuar/ev-tekstili/havlu',
  '/besiktas-bornoz': '/aksesuar/ev-tekstili/bornoz',
  '/uyku-seti': '/aksesuar/ev-tekstili/uyku-seti',
  '/aksesuar-nevresim-takimi': '/aksesuar/ev-tekstili/nevresim-takimi',
  '/aksesuar-mug': accessoryPath + '/mug',
  '/besiktas-mug': accessoryPath + '/mug',
  '/aksesuar-bere': accessoryPath + '/bere',
  '/aksesuar-rozet': accessoryPath + '/aksesuar-rozet',
  '/aksesuar-bileklik': accessoryPath + '/bileklik',
  '/erkek/giyim/mont': '/erkek/giyim/mont-ceket',
  '/kadin/giyim/mont': '/kadin/giyim/mont-ceket',
  '/erkek-giyim-basketbol': '/erkek/giyim/basketbol',
  '/cocuk/kamp-antrenman-urunleri': '/cocuk/kamp-antrenman',
  '/deniz-sortu': '/cocuk/giyim/deniz-sortu',
  '/terlik-9562': '/cocuk/giyim/terlik',
  '/cocuk-giyim-ayakkabi-13822': '/cocuk/giyim/ayakkabi',
  '/atkibere-seti': '/cocuk/aksesuar/atki-bere-seti',
  '/cocuk/okul-kirtasiye': '/cocuk/kirtasiye',
  '/cocuk/okul-kirtasiye/okul-cantasi': '/cocuk/kirtasiye/canta',
  '/cocuk/okul-kirtasiye/matara': '/cocuk/kirtasiye/matara',
  '/aksesuar/aksesuarlar': accessoryPath,
  '/atkibere-seti-10276': accessoryPath + '/atki-bere-seti',
  '/aksesuar-aksesuar-cuzdan-23841': accessoryPath + '/cuzdan',
  '/anahtarlik-9784': accessoryPath + '/aksesuar-anahtarlik',
  '/hobi': '/aksesuar/hobi-oyuncak/hobi',
  '/aksesuar-top': '/aksesuar/hobi-oyuncak/top',
  ...Object.fromEntries(['t-shirt', 'tek-alt', 'sweatshirt'].map(type => [
    '/cocuk/kamp-antrenman-urunleri/' + type, '/cocuk/kamp-antrenman/' + type
  ])),
  ...Object.fromEntries(Object.entries(accessoryTypes).map(([official, local]) => [
    '/aksesuar/aksesuarlar/' + official, accessoryPath + '/' + local
  ])),
  ...Object.fromEntries(Object.entries(shortcutSections).flatMap(([official, local]) =>
    audienceSlugs.map(audience => ['/' + official + '/' + audience, '/' + audience + '/' + local])
  ))
}
