import type { RouteLocationNormalized, RouteLocationRaw } from 'vue-router'

export const demoNavigation = [
  { label: 'Satış Noktaları', to: { name: 'stores' } },
  { label: 'Sipariş Takip', to: { name: 'order-tracking' } },
  { label: 'Hediye Kartı', to: { name: 'gift-card' } },
  { label: 'Seremoni', to: { name: 'ceremony' } },
  { label: 'Hakkımızda', to: { name: 'information', params: { article: 'hakkimizda' } } },
  { label: 'Sıkça Sorulan Sorular', to: { name: 'information', params: { article: 'sikca-sorulan-sorular' } } },
  { label: 'İletişim', to: { name: 'information', params: { article: 'iletisim' } } },
  { label: 'Üyelik Sözleşmesi', to: { name: 'information', params: { article: 'uyelik-sozlesmesi' } } }
]

export function informationLink(article: string) {
  return { name: 'information', params: { article } }
}

export const directoryNavigation = {
  corporate: {
    title: 'Kurumsal',
    links: [demoNavigation[5], demoNavigation[4], demoNavigation[0], demoNavigation[7], demoNavigation[6], demoNavigation[1]]
  },
  help: {
    title: 'Yardım',
    links: [
      demoNavigation[5],
      ...[
        ['Cayma Formu', 'cayma-formu'], ['İş Başvuru Formu', 'is-basvuru-formu'],
        ['Mesafeli Satış Sözleşmesi', 'mesafeli-satis-sozlesmesi'], ['Üyelik Sözleşmesi', 'uyelik-sozlesmesi'],
        ['Kullanım Koşulları', 'kullanim-kosullari'],
        ['İptal ve İade Koşulları', 'iptal-ve-iade-kosullari'], ['Tüketici Hakları', 'tuketici-haklari'],
        ['Korsan İhbar', 'korsan-ihbar'], ['Franchise Başvurusu', 'franchise-basvuru-formu'],
        ['Yurt Dışına Kargo', 'yurt-disi-kargo-secenegi']
      ].map(([label, article]) => ({ label, to: informationLink(article) }))
    ]
  }
}

export function accountLink(tab: string) {
  return { name: 'account', query: { sekme: tab } }
}

const loginLink = (to: RouteLocationNormalized) => accountLink(to.query.action === 'register' ? 'uyelik' : 'giris')

export const accountAndServiceRedirects = {
  '/hediyekarti': '/hediye-karti',
  '/uyeliksiz-alisveris': '/c/delivery',
  '/cerez-ve-gizlilik-politikasi': '/gizlilik-politikasi',
  '/u/orders': '/hesabim/siparisler',
  '/u/returns': '/hesabim/iadeler',
  '/u/gift-cards': '/hediye-karti',
  '/u/favorites': '/hesabim/favoriler',
  '/u/coupons': '/hesabim/kuponlar',
  '/u/messages': '/hesabim/mesajlar',
  '/u/addresses': '/hesabim/adresler',
  '/u/info': '/hesabim/profil',
  '/u/change-password': '/hesabim/sifre-degistir',
}

export const serviceRouteRedirects: Record<string, RouteLocationRaw | typeof loginLink> = {
  ...accountAndServiceRedirects,
  '/iletisim/%20': informationLink('iletisim'),
  '/login': loginLink,
  '/giris': loginLink,
  '/gift-kart': { name: 'gift-card' },
  '/kisisel-verilerin-korunmasi-kanunu': informationLink('guvenlik'),
  '/seremoni/magaza': { name: 'ceremony' },
  '/seremoni/sepetim': { name: 'cart' },
  '/seremoni/hakkimizda': { name: 'ceremony' },
  '/seremoni/kisisel-verilerin-korunmasi-kanunu': informationLink('guvenlik'),
  '/seremoni/mesafeli-satis-sozlesmesi': informationLink('mesafeli-satis-sozlesmesi'),
  '/seremoni/iletisim-formu-aydinlatma-metni': informationLink('iletisim-formu-aydinlatma-metni')
}

export const privacyNotices: Record<string, [string, string]> = {
  'gift-card-aydinlatma-metni': ['Hediye Kartı Aydınlatma Metni', 'hediye'],
  'gift-card-hediye-edilecek-kisi-aydinlatma-metni': ['Hediye Kartı Alıcı Bilgileri', 'hediye'],
  'franchise-basvuru-formu-aydinlatma-metni': ['Franchise Başvurusu Aydınlatma Metni', 'franchise'],
  'cayma-formu-aydinlatma-metni': ['Cayma Formu Aydınlatma Metni', 'cayma'],
  'korsan-ihbar-formu-aydinlatma-metni': ['Korsan İhbar Aydınlatma Metni', 'ihbar'],
  'iletisim-formu-aydinlatma-metni': ['İletişim Formu Aydınlatma Metni', 'iletisim'],
  'mesafeli-satis-aydinlatma-metni': ['Mesafeli Satış Aydınlatma Metni', 'teslimat'],
  'siparis-takip-aydinlatma-metni': ['Sipariş Takip Aydınlatma Metni', 'takip'],
  'stoga-gelince-haber-ver-alani-aydinlatma-metni': ['Stok Bildirimi Aydınlatma Metni', 'stok'],
  'e-bulten-aydinlatma-metni': ['E-Bülten Aydınlatma Metni', 'bulten'],
  'e-bulten-acik-riza-metni': ['E-Bülten Açık Rıza Metni', 'bulten'],
  'ticari-elektronik-ileti-acik-riza-metni': ['Ticari Elektronik İleti Açık Rıza Metni', 'bulten'],
  'ticari-elektronik-ileti-gonderilmesine-iliskin-aydinlatma-metni': ['Ticari Elektronik İleti Aydınlatma Metni', 'bulten'],
  'uyelik-aydinlatma-metni': ['Üyelik Aydınlatma Metni', 'uyelik'],
  'cerez-aydinlatma-metni': ['Çerez Aydınlatma Metni', 'cerez']
}

export const articleSlugs = [
  'hakkimizda', 'sikca-sorulan-sorular', 'iletisim', 'mesafeli-satis-sozlesmesi',
  'iptal-ve-iade-kosullari', 'cayma-formu', 'korsan-ihbar', 'franchise-basvuru-formu',
  'yurt-disi-kargo-secenegi', 'uyelik-sozlesmesi', 'kullanim-kosullari', 'guvenlik', 'gizlilik-politikasi', 'cerez-tercihleri', 'tuketici-haklari',
  'is-basvuru-formu', 'sifremi-unuttum', 'msue-hakkinda-yonetmelik', 'katalog', 'kampanyalar',
  ...Object.keys(privacyNotices)
]
