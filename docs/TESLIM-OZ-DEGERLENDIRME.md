# Kartal Atölye teslim öz değerlendirmesi

Ödev belgesinin yedi sayfası okunarak Bölüm 2–9 ve son kontrol listesi kaynak kod, yerel Express, Nuxt ve Chrome üzerinden denetlendi. Başlangıç yerel `main` ucu `f393424` ve 70 commit’ti. Yerel Vite referansı değişmeden 4310’da, son Nuxt sürümü 4311’de karşılaştırıldı.

## Puan tablosu

Bu puan teknik kanıtlara göre öz değerlendirmedir. Öğretim üyesinin notu, proje onayı ve sözlü savunma ayrıca değerlendirilir.

| PDF ölçütü | Azami | Öz puan | Kanıt ve düşülen puan |
|---|---:|---:|---|
| Mimari ve Atomic Design | 20 | 20 | 15 atom, 26 molecule, 35 organism ve dört Nuxt layout. 182 kaynak ve test dosyasında AST/SFC taramasıyla alt katmandan store/API ve ters bileşen bağımlılığı aranıp bulunmadı. Servis menüsü organism’e, statik gösterim verileri prop’lara taşındı. |
| Nuxt, Router, Pinia, SSR/SSG | 20 | 19 | Nuxt 3.21.11, 28 dosya sayfası, altı dinamik dosya, dört middleware ve yedi store. Kategori, ürün, arama, marka, kampanya ve vitrin SSR yanıtı, yedi SSG bilgi sayfası ve birden çok CSR alışveriş/hesap rotası doğrulandı. Konuğa açık giriş ve kayıt formları tarayıcı oturumuna bağlı CSR kabuğunda kalır. |
| Hedef siteye benzerlik ve kapsam | 20 | 16 | PDF’nin çekirdek ekranları ve pencereleri, 148 katalog adresi ve dört genişlikte yerel görsel referans kontrolü. Canlı mağazanın değişen bütün ekranlarını kapsayan güncel bir envanter ve doğrulanmış tam eşleşme bulunmuyor. |
| Veri katmanı | 15 | 13 | 15 Express GET ucu, 261 ürün, 18 Express kategorisi, 9 marka. JSON, API ve Nuxt ilk HTML toplamları karşılaştırıldı. Auth ve altı Firestore koleksiyonu emülatörde kullanıldı. Canlı Firebase projesi ve buluttaki kurallar doğrulanamadı. |
| TypeScript ve kod kalitesi | 10 | 9 | Strict TypeScript, 30 merkezi tip/arayüz ve sıfır açık `any`. Hidrasyon ve konsol tarayıcı testine dahil. Nuxt 3 korundu. Bağımlılık denetiminde kalan bildirimler tam puanı engelliyor. |
| Yapay zekâ kullanımı ve savunma | 10 | 6 | AGENTS.md ile AI-LOG.md mevcut. Önceki 15 numaralı kayıt ve bu turdaki beş yeni istem, araç ve düzeltme kaydı dosyada. Öğrencinin sözlü savunması gözlemlenmedi. |
| Dokümantasyon ve teslim | 5 | 4 | README, örnek ortam, temiz kurulum, güncel bir sayfalık kısa rapor ve 3 dakika 31 saniyelik demo yerelde mevcut. Uzak depo başlangıçtan beri mevcut, son teslim commit’leri yerel ve öğretim üyesinin erişimi doğrulanmadı. |
| **Toplam** | **100** | **87** | **Bonus 0.** Test koşucusu Node test. Bu denetimde Lighthouse puanı ve canlı yayın ölçülmedi. |

## Kaynak ve çalışma zamanı kanıtı

| Gereksinim | Sonuç | Kanıt |
|---|---|---|
| Vue 3, Nuxt 3, TypeScript strict | Geçti | [package.json](../package.json), [nuxt.config.ts](../nuxt.config.ts), [tsconfig.json](../tsconfig.json). Vue SFC taramasında Options API ya da boş ve tipsiz script yok. `npm run typecheck` ayrıca çalıştırıldı. |
| 15 sayfa, 4 layout, 4 dinamik/iç içe rota | 28, 4, 6 | [Sayfalar](../pages/), [layout’lar](../layouts/). Ürün, kategori, marka ve sipariş detayı gerçek dosya tabanlı rotalar. |
| 15 atom, 12 molecule, 8 organism | 15, 26, 35 | [Bileşenler](../src/components/). Atomlar bağımsız. Molecule girdileri prop, etkileşimleri emit. [ServiceNavigation](../src/components/organisms/ServiceNavigation.vue) veri seçimini yürütür, [ServiceTemplate](../src/components/templates/ServiceTemplate.vue) yerleşimi sağlar. |
| 5 Pinia store, 6 composable, 3 middleware | 7, 8, 4 | [Store’lar](../src/stores/), [Nuxt composable’ları](../composables/), [UI composable’ları](../src/composables/), [middleware](../middleware/). Auth, sepet, favori, katalog ve UI bağımsız store’larda. |
| SSR 6, SSG 4, CSR 2 | Karşılandı | [Rota kuralları](../nuxt.config.ts) ve [README render tablosu](../README.md). SSR’de kaynak ilk HTML’de. Yedi SSG bilgi sayfası çıktı dosyası olarak üretilir. Hesap ve ödeme tarayıcı oturumunda CSR ile açılır. |
| SEO ve Open Graph | Açık katalogda doğrulandı | [useStoreSeo](../composables/useStoreSeo.ts). 148 katalog ve 261 ürün SSR yanıtında Open Graph görsel etiketi denetlendi. Dağıtımda site kökeni `NUXT_PUBLIC_SITE_URL` ile verilebilir. |
| Express 12 uç, en az 2 filtreli uç, JSON ve CORS | 15 GET | [Express uygulaması](../server-api/app.ts), [JSON](../server-api/data/), [API testi](../scripts/api.test.ts). Ürün, kategori, marka ve arama filtre, fiyat sırası ve sayfalama sunar. |
| 100 ürün, 10 kategori, 8 marka | 261, 18, 9 | [148 adres ve marka tablosu](KATALOG-TESLIM-SAYIMI.md). Kategori sayımı benzersiz ürün kodu üzerinden yapıldı. 34 dar adres tek ürün içerir. |
| Firebase Auth, 4+ koleksiyon ve güvenlik | Yerelde 6 koleksiyon | [İstemci eklentisi](../plugins/firebase.client.ts), [auth store](../src/stores/auth.ts), [Firestore kuralları](../firestore.rules), [emülatör testi](../scripts/firebase-check.ts). `users`, `carts`, `favorites`, `addresses`, `orders`, `reviews`. Yorumların herkese açık okunması tasarım gereği, yorum yazma ve silme sahiplikle sınırlı. |
| Gerçek Firebase | Doğrulanamadı | `.env.example` yapılandırma adlarını sağlar. Canlı yapılandırma ve test hesabı bu denetimde yoktu. Emülatör sonucu bulut bağlantısı veya canlı kurallar için kanıt sayılmadı. |
| 12 merkezi tip, 4 form | 30 tip, 4+ form | [Tipler](../types/commerce.ts), [AuthForm](../src/components/organisms/AuthForm.vue), [AddressBook](../src/components/organisms/AddressBook.vue), [CheckoutDemoPage](../src/pages/CheckoutDemoPage.vue). Giriş, kayıt, adres ve ödeme hata durumları tarayıcıda tetiklendi. |
| Üç responsive kırılım | Dört genişlik | 390 ve 768 px’de üst bölüm 52 px, 1440 ve 1920 px’de 131 px. Menü Fira Sans 14 px. Arama ikonu 26 px, mobil menü ikonu 22 px. Destek 92 × 34 px masaüstü, 92 × 36 px mobil ve 20 px ikon. Eski ve yeni yerel referansta aynı ölçüler alındı. |
| Gizli anahtarlar, ortam, temiz kurulum | Yerelde doğrulandı | [Örnek ortam](../.env.example), [kilit dosyası](../package-lock.json), [başlatıcı](../scripts/dev.mjs). Node 24.24.0 ile `npm ci`. Gerçek anahtar veya müşteri verisi kullanılmadı. |
| 50 commit, AI kayıtları, teslim belgeleri | Yerel teslim hazır | 70 commit başlangıç geçmişi korunmuştur. [AGENTS](../AGENTS.md), [AI-LOG](../AI-LOG.md), [README](../README.md), [kısa rapor](kisa-proje-raporu.pdf), [demo](demo-video.mp4). |
| Öğretim üyesi onayı, erişim ve savunma | Açık | Başlangıç site onayı, değerlendiriciye depo erişimi, sözlü savunma ve canlı Firebase kullanıcıya bağlıdır. |

## PDF Bölüm 7

| Ekran veya pencere | Rota veya bileşen | Kanıt |
|---|---|---|
| Ana sayfa, kategori, arama | `/`, 148 katalog adresi, `/arama` | Açılış, açılır menü, ürün kartı, marka filtresi, fiyat sırası, 12 → 24 kart sayfalaması. |
| Ürün detayı | `/urunler/:slug` | 261 SSR galerisi, ön/alternatif görsel, örnek galeri büyütme, renk seçenekleri, benzer ürünler ve yorum bölümü. |
| Marka, mağaza, kampanya, indirim | `/markalar`, `/markalar/:slug`, `/satis-noktalarimiz`, `/kampanyalar`, `/indirim` | API sayımı ve tarayıcı rotaları. |
| Sepet, adres, kargo, ödeme, onay | `/c/cart-summary`, `/c/delivery`, `/c/payment`, `/c/order-summary` | Konuk alışverişi, ücretsiz/hızlı kargo seçenekleri, simüle ödeme ve onay. |
| Giriş, kayıt, şifre sıfırlama | `/giris`, `/kayit`, `/sifremi-unuttum` | E-posta doğrulama, şifre tekrarı doğrulama, emülatör sıfırlama isteği ve giriş. |
| Profil, siparişler liste ve detay, adres, favori, yorumlar | `/hesabim/**` | Emülatör hesabı, örnek sipariş, adres pencereleri ve hesap menüsü. |
| Hakkımızda, SSS, yardım, iletişim, gizlilik, iade, kullanım koşulları | Yedi SSG bilgi rotası | Chrome açılışları ve `.output/public` HTML dosyaları. |
| 404 ve genel hata | [Dosya rotası](../pages/%5B...path%5D.vue), [error.vue](../error.vue) | Bilinmeyen rota HTTP 404. Genel hata bileşeni yerel testte sentetik Nuxt hata durumuyla açıldı. |
| Mini sepet, mobil menü, mobil filtre, adres ekle ve düzenle, giriş, önizleme, toast | [Chrome senaryosu](../scripts/nuxt-browser.mjs) | Tümü mevcut. Alışveriş, hesap ve katalog akışıyla açılışlar test edildi. |

Ana sayfada katalog bağlantısı kesilirse sayfa yerel örnek ürünleri gösterir ve durum bildirir. Liste, arama, ürün, marka ve kampanya ekranlarında boş/hata/yükleme dalları bulunur. Mağaza dizini gömülü örnek adreslerle çalışır. Hesap ekranlarında çalışma zamanı verileri için ayrı yükleme, hata ve boş durumları vardır.

## Açık kalanlar

- 34 tek ürünlü adres tabloda görülebilir. Saat, kravat, rozet ve bazı dar arşiv gruplarında örnek çeşit sınırlıdır. Zayıf kategoriler, aynı ürünü kopyalayarak doldurulmadı.
- Örnek katalogla güvenilir eşleşmesi bulunmayan 123 eski ürün adresi ürün bulunamadı ekranını gösterir. Bunlar görünür menü adresi değildir.
- Firebase SDK 13.5.1 güncellemesi uygulandı. Yerel doğrulama geçti. `npm audit --omit=dev` çıktısı 17 bildirim gösterdi. Bunların biri yüksek, 16’sı orta. Nuxt için önerilen ana sürüm değişikliği, ödevin Nuxt 3 sınırını aşar. [Firebase SDK sürüm notları](https://firebase.google.com/support/release-notes/js)

## Son komutlar ve teslim kanıtı

| Kontrol | Sonuç |
|---|---|
| Node 24.24.0 ile temiz `npm ci` | Çıkış 0. İlk Windows dosya kilidi projeye ait açık emülatör kapatılarak çözüldü. |
| `npm test`, `npm run test:api`, `npm run typecheck` | Çıkış 0. Birim ve entegrasyon toplamı 8 test. Ayrı API koşusu 3 test. |
| `npm run audit:catalog` | 148 kategori, 9 marka, 261 ön ve alternatif ürün galerisi ile Open Graph işaretleri doğrulandı. |
| `npm run seed:firebase`, `npm run test:firebase`, Chrome senaryosu | Çıkış 0. Örnek oturum, altı koleksiyonda izolasyon, marka filtresi, galeri, ödeme, sipariş, adres pencereleri ve genel hata doğrulandı. |
| `npm run build`, `npm run generate` | Çıkış 0. Vite paket büyüklüğü uyarısı verdi. Statik ana sayfada ürün verisi, Open Graph ve yedi bilgi sayfası doğrulandı. Çıktıda 261 ön ürün görseli ve yedi şeffaf menü görseli var. |
| Kısa rapor ve demo | Tek sayfalık PDF yeniden açılarak Türkçe metni ve görünümü kontrol edildi. Demo 24 sahne, 1280 × 720, H.264 ve 3 dakika 31 saniye. İlk yedi sahnede yerel referans ve son vitrin yan yana. |
