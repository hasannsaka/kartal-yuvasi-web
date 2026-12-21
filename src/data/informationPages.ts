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
  { topic: 'siparis', title: 'Demo hediye kartı nasıl hazırlanır?', text: 'Tutarı seç. Gönderen ve alıcı adını, alıcının e-posta adresini ve gönderim tarihini örnek bilgilerle doldur. İstersen bir mesaj ekleyip kartı sepete atabilirsin. Yalnızca dijital kart içeren siparişlerde kargo gerekmez.', link: { label: 'Hediye Kartı', to: { name: 'gift-card' } } },
  { topic: 'magaza', title: 'Mağazalar nasıl filtrelenir?', text: 'Satış Noktaları sayfasında önce şehri, ardından ilçeyi seç. Liste ile haritadaki işaretler birlikte güncellenir.', link: { label: 'Satış Noktaları', to: { name: 'stores' } } },
  { topic: 'magaza', title: 'Forma baskısı nasıl ücretlendirilir?', text: 'Bu projede isim ve numara baskısı ' + jerseyPrintFee + ' TL tutar. Deplasman forması kampanyası uygulanırken baskı ücreti ayrı hesaplanır.' }
]

const branches = {
  label: 'Demo mağaza dizini',
  to: { name: 'stores' }
}

const privacyContexts: Record<string, [string, RouteLocationRaw]> = {
  hediye: ['Kart için gönderen ve alıcı adı, alıcının e-posta adresi ve gönderim tarihi gerekir. Mesaj isteğe bağlıdır. Bu bilgiler sepette ve siparişte yer alır. Örnek bilgiler kullan. E-posta gönderimi simüle edilir.', { name: 'gift-card' }],
  franchise: ['Başvuru adımı hazır mağaza türleriyle canlandırılır. Gerçek başvuru kaydı oluşturulmaz.', informationLink('franchise-basvuru-formu')],
  cayma: ['İade önizlemesinde hazır bir neden seçilir. Örnek durum bu sayfanın açık olduğu süre boyunca gösterilir.', informationLink('cayma-formu')],
  ihbar: ['İhbar önizlemesinde ürün etiketi ve çevrimiçi ilan gibi örnek konular seçilebilir. Dosya veya iletişim bilgisi gerekmez.', informationLink('korsan-ihbar')],
  iletisim: ['Form, iletişim bilgilerini ve mesajını tarayıcıda kontrol eder. Örnek bilgiler kullan. Mesaj mağazaya gönderilmez.', informationLink('iletisim')],
  teslimat: ['Sepet ve tercih edilen örnek teslimat ile ödeme yöntemi sipariş özeti üzerinde gösterilir.', { name: 'checkout-delivery' }],
  takip: ['Takip ekranında örnek siparişi ve iletişim profilini seçebilirsin. Hesabına kaydedilen siparişler için Siparişlerim bölümünü aç.', { name: 'order-tracking' }],
  stok: ['Ürün sayfasında katalogdaki beden ve ürün bilgileri yer alır. Canlı stok bildirimi için iletişim alanı açılmaz.', informationLink('sikca-sorulan-sorular')],
  bulten: ['Üyelik demosu eğitim projesinde yerel bir görünüm açar. Ticari ileti tercihi ve abonelik kaydı oluşturulmaz.', accountLink('uyelik')],
  uyelik: ['Firebase etkin olduğunda e-posta ve parola ile giriş yapılır. Profil, adresler, favoriler ve siparişler hesaba bağlı olarak saklanır.', accountLink('uyelik')],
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
      { title: 'Demo işlem kapsamı', text: 'Siparişi onayla düğmesi örnek siparişi oluşturur. Hesabına giriş yaptıysan siparişi Siparişlerim bölümünde görebilirsin. Ücret alınmaz ve fatura kesilmez.' }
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
      { title: 'Örnek iade akışı', text: 'Giriş yaptıktan sonra İadelerim bölümünde ürün içeren bir sipariş seçip nedenini yazarak iade talebi oluşturabilir veya talebini iptal edebilirsin. Cayma Formu yalnızca önizleme sunar. Para iadesi yapılmaz.' }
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
      { title: 'Teslimat seçenekleri', text: 'Fiziksel ürünlerde standart kargo ücretsizdir. Hızlı kargo ücreti sipariş toplamına eklenir. Yurt dışı gönderimi ve gerçek teslimat yapılmaz.' },
      { title: 'Teslimat demosu', text: 'Bir örnek sepet oluştur, teslimat adımında bir yöntem seç ve sipariş özetinde seçimini incele.' }
    ],
    links: [{ label: 'Teslimat demosu', to: { name: 'checkout-delivery' } }]
  },
  'kullanim-kosullari': {
    title: 'Kullanım Koşulları',
    sections: [
      { title: 'Eğitim amacı', text: 'Bu öğrenci projesinde mağazayı gezebilir, forma tasarlayabilir ve örnek sipariş verebilirsin. Ürünler, fiyatlar ve stok bilgileri yalnızca ders çalışması için hazırlanmıştır.' },
      { title: 'Ödeme ve teslimat', text: 'Siparişi onayladığında ücret alınmaz, fatura kesilmez ve kargo çıkmaz. Hediye kartının e-posta gönderimi de simüle edilir. Gerçek ödeme bilgisi girme.' },
      { title: 'Hesap ve veriler', text: 'Denemelerde örnek ad, adres ve iletişim bilgileri kullan. Başkalarının bilgilerini paylaşma. Oturum açtığında sepetin, favorilerin ve siparişlerin hesabına kaydedilebilir. Ortak bir cihaz kullanıyorsan işin bitince çıkış yap.' },
      { title: 'Yorumlar ve içerik', text: 'Ürün yorumların ve görünen adın herkese açıktır. Yorumlarında kişisel bilgi paylaşma ve diğer kullanıcılara saygılı ol. Örnek ürünleri ve kampanyaları gerçek satış teklifi olarak sunma.' }
    ],
    links: [
      { label: 'Gizlilik Politikası', to: informationLink('gizlilik-politikasi') },
      { label: 'İptal ve İade Koşulları', to: informationLink('iptal-ve-iade-kosullari') }
    ]
  },
  'uyelik-sozlesmesi': {
    title: 'Üyelik Sözleşmesi',
    sections: [{ title: 'Demo hesap', text: 'Hesabım ekranında örnek profili inceleyebilirsin. Firebase etkinse kayıt ekranında e-posta ve parola ile hesap oluşturabilir, giriş yaptıktan sonra siparişlerini ve adreslerini yönetebilirsin.' }],
    links: [
      { label: 'Kullanım Koşulları', to: informationLink('kullanim-kosullari') },
      { label: 'Üyelik ekranı', to: '/kayit' },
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
      title: 'Deplasman forması kampanyası',
      text: `Erkek ve çocuk deplasman forması satırlarına sepette %${jerseyCampaign.rate * 100} indirim uygulanır. İsim ve numara baskısı ayrı ücretlendirilir.`
    }],
    links: [
      { label: 'Formaları incele', to: categoryLocation('futbol', 'mac-urunleri', 'forma') },
      { label: 'İndirimli ürünler', to: categoryLocation('indirim') }
    ]
  },
  guvenlik: {
    title: 'Güvenlik ve Veri Kullanımı',
    sections: [
      { title: 'Yerel saklama', text: 'Konuk sepeti ve favoriler tarayıcıda tutulur. Giriş yaptığında sepet ve favoriler hesabınla eşitlenir.' },
      { title: 'Örnek işlem verileri', text: 'Teslimat formunda örnek adres kullan. Ödeme adımında yalnızca simüle bir yöntem seçersin. Sipariş takip ekranı örnek aşamaları gösterir.' }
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
