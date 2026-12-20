import type { RouteLocationRaw } from 'vue-router'

interface InformationLink { label: string; to: RouteLocationRaw }
interface InformationArticle {
  title: string
  sections?: { title: string; text: string }[]
  links?: InformationLink[]
  questions?: { title: string; topic: string; text: string; link?: InformationLink }[]
  scenario?: { label: string; options: string[]; action: string; result: string }
  contact?: boolean
  recovery?: boolean
  preferences?: boolean
}
import { jerseyCampaign, jerseyPrintFee } from './jerseyPricing.js'
import { categories, categoryLocation, collections } from './categories.js'
import { accountLink, informationLink, privacyNotices } from './serviceNavigation.js'
import { siteName } from './siteIdentity.js'

export const faqTopics = [
  { id: 'hesap', name: 'Hesap ve favoriler' },
  { id: 'siparis', name: 'Sepet ve sipariş' },
  { id: 'magaza', name: 'Mağaza ve ürünler' }
]

const questions = [
  { topic: 'hesap', title: 'Üyelik demosunu nasıl deneyebilirim?', text: 'Hesabım sayfasındaki Üye Ol sekmesi ile örnek hesap görünümünü açabilirsin.', link: { label: 'Üyelik demosu', to: { name: 'account', query: { sekme: 'uyelik' } } } },
  { topic: 'hesap', title: 'Favorilerime nasıl ulaşırım?', text: 'Bir ürünün detayında favori düğmesini kullan. Seçimlerin bu tarayıcıda saklanır.', link: { label: 'Favorilerim', to: { name: 'account', query: { sekme: 'favoriler' } } } },
  { topic: 'siparis', title: 'Örnek siparişi nasıl takip ederim?', text: 'Sipariş Takip sayfasında hazır örneklerden birini seçerek aşamalarını görebilirsin.', link: { label: 'Sipariş Takip', to: { name: 'order-tracking' } } },
  { topic: 'siparis', title: 'Teslimat ve ödeme nasıl denenir?', text: 'Bir ürün ekledikten sonra sepet özetinden örnek teslimat ve ödeme türünü seç. Son adımda simülasyon özeti görünür.', link: { label: 'Sepet özeti', to: { name: 'cart' } } },
  { topic: 'siparis', title: 'Demo hediye kartı nasıl hazırlanır?', text: 'Örnek tutar ve alıcı profilini seç. Kartı önizledikten sonra yerel sepete ekleyebilirsin.', link: { label: 'Hediye Kartı', to: { name: 'gift-card' } } },
  { topic: 'magaza', title: 'Mağazalar nasıl filtrelenir?', text: 'Satış Noktaları sayfasında önce şehri, ardından ilçeyi seç. Liste ile haritadaki işaretler birlikte güncellenir.', link: { label: 'Satış Noktaları', to: { name: 'stores' } } },
  { topic: 'magaza', title: 'Forma baskısı nasıl ücretlendirilir?', text: 'Bu projede isim ve numara baskısı ' + jerseyPrintFee + ' TL tutar. Çubuklu forma kampanyası uygulanırken baskı ücreti ayrı hesaplanır.' }
]

const branches = {
  label: 'Demo mağaza dizini',
  to: { name: 'stores' }
}

const privacyContexts: Record<string, [string, RouteLocationRaw]> = {
  hediye: ['Kart önizlemesinde tutar ve alıcı profili hazır örneklerden seçilir. Ad, e-posta ve teslimat tarihi girilmez.', { name: 'gift-card' }],
  franchise: ['Başvuru adımı hazır mağaza türleriyle canlandırılır. Gerçek başvuru kaydı oluşturulmaz.', informationLink('franchise-basvuru-formu')],
  cayma: ['İade önizlemesinde hazır bir neden seçilir. Örnek durum bu sayfanın açık olduğu süre boyunca gösterilir.', informationLink('cayma-formu')],
  ihbar: ['İhbar önizlemesinde ürün etiketi ve çevrimiçi ilan gibi örnek konular seçilebilir. Dosya veya iletişim bilgisi gerekmez.', informationLink('korsan-ihbar')],
  iletisim: ['İletişim ekranı hazır cümlelerle önizleme yapar ve seçilen konunun yardım sayfasını açar.', informationLink('iletisim')],
  teslimat: ['Sepet ve tercih edilen örnek teslimat ile ödeme yöntemi sipariş özeti üzerinde gösterilir.', { name: 'checkout-delivery' }],
  takip: ['Sabit sipariş örnekleri ve aynı oturumdaki checkout önizlemesi kullanılabilir. Telefon bilgisi girilmez.', { name: 'order-tracking' }],
  stok: ['Ürün sayfasında katalogdaki beden ve ürün bilgileri yer alır. Canlı stok bildirimi için iletişim alanı açılmaz.', informationLink('sikca-sorulan-sorular')],
  bulten: ['Üyelik demosu eğitim projesinde yerel bir görünüm açar. Ticari ileti tercihi ve abonelik kaydı oluşturulmaz.', accountLink('uyelik')],
  uyelik: ['Üyelik ve giriş ekranları hazır bir örnek görünümü açar. Tarayıcıda favoriler ve oturumdaki örnek tercihler saklanabilir.', accountLink('uyelik')],
  cerez: ['Sepet ve favoriler tarayıcıda saklanır. Çerez ayarları sayfasındaki örnek seçim sayfa oturumunun durumunu gösterir.', informationLink('cerez-tercihleri')]
}

const privacyArticles = Object.fromEntries(Object.entries(privacyNotices).map(([slug, [title, context]]) => {
  const [text, to] = privacyContexts[context]
  return [slug, { title, sections: [{ title: 'Yerel demo kapsamı', text }], links: [{ label: 'İlgili demo ekranı', to }] }]
}))
const tracking = { label: 'Örnek sipariş takibi', to: { name: 'order-tracking' } }
const contact = { label: 'İletişim konuları', to: informationLink('iletisim') }

export const informationPages: Record<string, InformationArticle> = {
  hakkimizda: {
    title: 'Hakkımızda',
    sections: [
      { title: siteName, text: 'Forma, antrenman giyimi ve taraftar aksesuarları içeren örnek bir spor giyim kataloğudur.' },
      { title: 'Eğitim projesi', text: 'Bu Vue projesi yerel katalog, erişilebilir arayüz ve alışveriş simülasyonunu bir araya getirir. Mağaza bulma, sepete ekleme ve takip adımları eğitim amacıyla denenebilir.' }
    ],
    links: [branches, { label: 'Örnek iş başvurusu', to: informationLink('is-basvuru-formu') }]
  },
  'sikca-sorulan-sorular': { title: 'Sıkça Sorulan Sorular', questions, links: [contact] },
  iletisim: {
    title: 'İletişim',
    contact: true,
    links: [branches, tracking]
  },
  'mesafeli-satis-sozlesmesi': {
    title: 'Mesafeli Satış Sözleşmesi',
    sections: [
      { title: 'Sepet, teslimat ve toplam', text: 'Eğitim örneğinde sepet satırları, örnek teslimat yöntemi, örnek ödeme türü ve toplam bedel sipariş önizlemesinde gösterilir.' },
      { title: 'Demo işlem kapsamı', text: 'Simülasyonu tamamla düğmesi oturum içindeki önizlemeyi tamamlar. Satış sözleşmesi veya fatura oluşturulmaz.' }
    ],
    links: [
      { label: 'Demo sepetini aç', to: { name: 'cart' } },
      { label: 'Mesafeli sözleşme örneği hakkında', to: informationLink('msue-hakkinda-yonetmelik') }
    ]
  },
  'iptal-ve-iade-kosullari': {
    title: 'İptal ve İade Koşulları',
    sections: [
      { title: 'Sepette değişiklik', text: 'Demo onayından önce ürün satırını kaldırabilir veya sepeti boşaltabilirsin. Silme işlemleri onay penceresinden geçer.' },
      { title: 'Örnek iade akışı', text: 'Cayma Formu sayfasında bir örnek neden seçerek iade incelemesinde gösterilebilecek durumu önizleyebilirsin.' }
    ],
    links: [{ label: 'Cayma Formu', to: informationLink('cayma-formu') }]
  },
  'cayma-formu': {
    title: 'Cayma Formu',
    sections: [{ title: 'İade önizlemesi', text: 'Hazır bir örnek neden seçerek iade aşamasını incele.' }],
    scenario: { label: 'Örnek neden', action: 'İadeyi önizle', options: ['Beden uyumu', 'Örnek ürün incelemesi'], result: 'Örnek iade incelemesi önizlendi.' },
    links: [tracking]
  },
  'korsan-ihbar': {
    title: 'Korsan İhbar',
    sections: [{ title: 'Örnek bildirim', text: 'Bir ürün veya ilan konusunda hangi inceleme başlığının seçilebildiğini dene.' }],
    scenario: { label: 'Örnek inceleme', action: 'Bildirimi önizle', options: ['Ürün etiketi', 'Çevrimiçi ilan'], result: 'Bildirim önizlemesi hazır.' },
    links: [contact]
  },
  'franchise-basvuru-formu': {
    title: 'Franchise Başvuru Formu',
    sections: [{ title: 'Mağaza planı örneği', text: 'Örnek bir mağaza türü seç. Eğitim simülasyonu başvuru planının hangi konuyu kapsadığını gösterir.' }],
    scenario: { label: 'Örnek mağaza türü', action: 'Planı önizle', options: ['Cadde mağazası', 'Alışveriş merkezi mağazası'], result: 'Örnek mağaza planı hazır.' },
    links: [branches]
  },
  'yurt-disi-kargo-secenegi': {
    title: 'Yurt Dışı Kargo Hizmeti',
    sections: [
      { title: 'Teslimat seçenekleri', text: 'Bu projede teslimat yöntemleri sabit örneklerle gösterilir. Kargo fiyatı veya tahmini varış tarihi hesaplanmaz.' },
      { title: 'Teslimat demosu', text: 'Bir örnek sepet oluştur, teslimat adımında bir yöntem seç ve sipariş özetinde seçimini incele.' }
    ],
    links: [{ label: 'Teslimat demosu', to: { name: 'checkout-delivery' } }]
  },
  'uyelik-sozlesmesi': {
    title: 'Üyelik Sözleşmesi',
    sections: [{ title: 'Demo hesap', text: 'Üyelik sekmesi bir örnek profil görünümü açar. Hesap, parola veya iletişim bilgisi olmadan favoriler ve sipariş örnekleri denenebilir.' }],
    links: [
      { label: 'Üyelik ekranı', to: accountLink('uyelik') },
      { label: 'Demo veri kullanımı', to: informationLink('uyelik-aydinlatma-metni') }
    ]
  },
  'is-basvuru-formu': {
    title: 'İş Başvurusu',
    sections: [{ title: 'Örnek başvuru', text: 'Hazır bir çalışma alanını seçerek başvuru önizlemesi oluştur. Özgeçmiş veya iletişim bilgisi gerekmez.' }],
    scenario: { label: 'Örnek çalışma alanı', action: 'Başvuruyu önizle', options: ['Mağaza', 'Katalog'], result: 'Örnek başvuru önizlemesi hazır.' },
    links: [contact]
  },
  'sifremi-unuttum': {
    title: 'Şifremi Unuttum',
    recovery: true,
    links: [{ label: 'Giriş demosu', to: accountLink('giris') }]
  },
  'msue-hakkinda-yonetmelik': {
    title: 'Mesafeli Sözleşme Bilgileri',
    sections: [{ title: 'Demo sipariş özeti', text: 'Sepet, teslimat ve ödeme adımlarını tamamlayarak eğitim siparişi özetinde gösterilen bilgileri inceleyebilirsin.' }],
    links: [{ label: 'Mesafeli satış demosu', to: informationLink('mesafeli-satis-sozlesmesi') }]
  },
  katalog: {
    title: 'Katalog',
    sections: [{ title: 'Kategoriler ve koleksiyonlar', text: 'Yerel kataloğu kategoriye veya koleksiyona göre aç.' }],
    links: [...categories, ...collections].map(category => ({ label: category.text, to: categoryLocation(category.slug) }))
  },
  kampanyalar: {
    title: 'Kampanyalar',
    sections: [{
      title: 'Çubuklu forma kampanyası',
      text: `Erkek ve çocuk çubuklu forma satırlarına sepette %${jerseyCampaign.rate * 100} indirim uygulanır. İsim ve numara baskısı ayrı ücretlendirilir.`
    }],
    links: [
      { label: 'Formaları incele', to: categoryLocation('futbol', 'mac-urunleri', 'forma') },
      { label: 'İndirimli ürünler', to: categoryLocation('indirim') }
    ]
  },
  guvenlik: {
    title: 'Güvenlik ve Veri Kullanımı',
    sections: [
      { title: 'Yerel saklama', text: 'Sepet oturumda, favoriler tarayıcının yerel saklama alanında tutulur.' },
      { title: 'Örnek işlem verileri', text: 'Sipariş takip, ödeme ve başvuru ekranları hazır seçenekler kullanır. Harita uzak bir konum servisine bağlanmadan çalışır.' }
    ],
    links: [{ label: 'Gizlilik politikası', to: informationLink('gizlilik-politikasi') }]
  },
  'gizlilik-politikasi': {
    title: 'Gizlilik Politikası',
    sections: [
      { title: 'Tarayıcıda tutulan bilgiler', text: 'Konuk sepeti, favoriler ve arayüz tercihleri bu tarayıcıda saklanır.' },
      { title: 'Örnek hesap verileri', text: 'Firebase etkin olduğunda kimlik doğrulama Firebase Auth ile yapılır. Profil, sepet, favoriler, adresler ve örnek siparişler Firestore’da hesabına bağlı olarak saklanır.' },
      { title: 'Ürün değerlendirmeleri', text: 'Ürün yorumları ve yorumda görünen ad ziyaretçilere açıktır. Dersi denerken örnek ad ve adres bilgileri kullan.' },
    ],
    links: [
      { label: 'Çerez aydınlatma metni', to: informationLink('cerez-aydinlatma-metni') },
      { label: 'Çerez tercihleri', to: informationLink('cerez-tercihleri') },
    ],
  },
  'tuketici-haklari': {
    title: 'Tüketici Hakları',
    sections: [{
      title: 'Alışveriş öncesi bilgiler',
      text: 'Gerçek bir alışverişte satıcının koşullarını, toplam bedeli ve iade sürecini sipariş vermeden önce kontrol edebilirsin. Bu sayfadaki bağlı örnekler eğitim projesinin sepet ve iade akışını gösterir.'
    }],
    links: [
      { label: 'Mesafeli satış hakkında', to: informationLink('mesafeli-satis-sozlesmesi') },
      { label: 'İade koşulları', to: informationLink('iptal-ve-iade-kosullari') },
      { label: 'Cayma hakkı örneği', to: informationLink('cayma-formu') }
    ]
  },
  'cerez-tercihleri': {
    title: 'Çerez Ayarları',
    sections: [],
    preferences: true
  },
  ...privacyArticles
}
