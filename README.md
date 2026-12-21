# Kartal Yuvası | Ders Projesi

Bu site Yalova Üniversitesi Web Programlama dersi kapsamında hazırlanmış bir öğrenci projesidir. Resmî satış sitesi değildir.

Proje, Kartal Yuvası alışveriş akışını temel alır ve kategoriye göre gezinme, forma kişiselleştirme, sepet, ödeme ve hesap etkileşimlerini örnekler. Kartal Atölye, katalogdaki dokuz örnek ürün markasından biridir. Katalogda yerel örnek metin ve görseller, satın almada simüle ödeme ve kargo kullanılır.

## Neden Kartal Yuvası?

Kartal Yuvası’nı kategori filtreleri, forma kişiselleştirme ve çok adımlı sipariş sürecini aynı projede çalışabilmek için seçtim. Özellikle forma baskısı, kullanıcının ürün sayfasında yaptığı seçimin sepete ve sipariş toplamına nasıl yansıdığını incelememe olanak verdi.

## Güncel teslim durumu

| Kapsam | Kaynak ve test sayıları |
|---|---|
| Sayfalar ve yönlendirme | 33 sayfa dosyası, 4 Nuxt layout, 4 middleware |
| Atomic Design | 15 atom, 27 molekül, 41 organizma |
| Durum ve ortak mantık | 7 Pinia store, 8 composable |
| Katalog ve API | 261 ürün, 18 kategori, 9 marka, 15 Express GET ucu |
| Doğrulama ve Git | 14 başarılı otomatik test, 0 hata, teslim dalında 100 commit |

Sayfa sayısı `pages/` altındaki dosyaları ifade eder. Uçtan uca katalog denetimindeki 148 kategori adresi, dinamik rotaların açtığı sayfa örnekleridir. Fiyat denetiminde 52 geçerli indirim doğrulandı.

Son kontrolde 14 test, TypeScript denetimi, üretim derlemesi, statik üretim ve Chrome konuk alışveriş senaryoları geçti. Dokuz statik sayfanın ve ana sayfanın HTML başlıkları ayrı ayrı doğrulandı. [Teslim kontrol listesi](REQUIREMENTS_CHECKLIST.md)

## Öğretim üyesinin bilgisayarında çalıştırma

[GitHub teslim deposunun `main` dalını](https://github.com/hasannsaka/kartal-yuvasi-web/tree/main) klonlayın veya teslim arşivini açın. Depoya erişim için yetkili bir GitHub hesabı gerekir. Proje kökünde Node.js **24 LTS** kullanın. Node.js 22 kullanılıyorsa en az 22.22 gerekir. Windows PowerShell’de gerekirse komutlarda `npm` yerine `npm.cmd` yazın.

```sh
npm ci
npm run dev
```

Mağaza [localhost:3000](http://localhost:3000), Express katalog API’si [127.0.0.1:3001/api/health](http://127.0.0.1:3001/api/health) adresinden açılır. Başlatıcı ikisini aynı komutla açar. 3000 portu doluysa `npm run dev -- --port 4311` kullanılabilir. Katalog, arama ve konuk alışveriş akışı ilk kurulumdan sonra Firebase ayarı eklenmeden açılır.

### Hesap ve sipariş akışını emülatörle deneme

1. `.env.example` dosyasını `.env` adıyla kopyalayın ve `NUXT_PUBLIC_FIREBASE_EMULATORS=true` ayarlayın. Windows’ta `Copy-Item .env.example .env`, macOS veya Linux’ta `cp .env.example .env` kullanılabilir.
2. Java 21 veya daha yeni bir Java sürümüyle bir terminalde `npm run emulators` çalıştırın. Auth 9199, Firestore 8180 portunu kullanır. Emülatör terminali açık kalsın.
3. İkinci terminalde `npm run seed:firebase`, ardından `npm run dev` çalıştırın. Nuxt açıksa ortam değişikliğinden sonra yeniden başlatın.
4. `/giris` adresinde emülatör hesabı `taraftar@example.invalid` ve yerel demo parolası `KartalDemo-2026` ile giriş yapın. `/hesabim/siparisler/ornek-siparis` örnek siparişi açar. Emülatörler çalışırken `npm run test:firebase` veri yalıtımını sınar.

### Canlı Firebase ile deneme

Teslim projesi `kartal-yuvasi-ders`, planı **Spark**, Firestore bölgesi **europe-west3** (Frankfurt). Google Analytics bağlantısı kapalıdır. E-posta/şifre sağlayıcısı ve [Firestore kuralları](firestore.rules) canlı projede etkindir. Gerçek Auth oturumu, örnek sipariş, kullanıcı izolasyonu ve tarayıcıdan sepet, favori, adres işlemleri denetlendi. [Firebase Console](https://console.firebase.google.com/project/kartal-yuvasi-ders/overview)

1. `.env.example` dosyasını `.env` adıyla kopyalayın. Proje sahibinden dört **web istemcisi** değerini alın veya yetkiniz varsa Firebase Console’da **Project settings → General → Your apps → Kartal Yuvası Ders Web** bölümünden okuyun.
2. `NUXT_PUBLIC_FIREBASE_API_KEY`, `NUXT_PUBLIC_FIREBASE_AUTH_DOMAIN`, `NUXT_PUBLIC_FIREBASE_PROJECT_ID` ve `NUXT_PUBLIC_FIREBASE_APP_ID` alanlarını doldurun. `NUXT_PUBLIC_FIREBASE_EMULATORS=false` bırakın. Geliştirme başlatıcısı `.env` dosyasını yükler. Nuxt istemci ayarlarını `runtimeConfig.public` üzerinden verir. Uygulamayı `npm run dev` ile başlatın veya yeniden başlatın.
3. `/giris` adresinden proje sahibinin ayrı kanalla paylaştığı canlı örnek hesapla giriş yapın. Örnek sipariş adresi `/hesabim/siparisler/ornek-siparis`. Canlı denetimi yeniden çalıştırmak için sadece yerel `.env` dosyasında `KARTAL_FIREBASE_TEST_EMAIL` ve `KARTAL_FIREBASE_TEST_PASSWORD` alanlarını tanımlayıp `npm run test:firebase -- --live` çalıştırın. Örnek kayıtları hazırlamak için `npm run seed:firebase -- --live` kullanılır.

`.env` Git dışında tutulur. Öğretim üyesi emülatör yolu ile bulut hesabı veya yerel Firebase yapılandırması olmadan hesap ve sipariş akışını inceleyebilir.

### Örnek hesap ve hediye kartı akışları

- İadelerim sayfasında ürün içeren bir sipariş seçip neden yazarak talep oluşturabilir ve talebi iptal edebilirsiniz.
- Kuponlarım sayfasından veya sepetteki **İndirim Kodu** alanından `ATOLYE10` uygulanabilir. Kupon, kampanya düşüldükten sonra ürün tutarına %10 indirim sağlar. Hediye kartı, paket ve kargo ücretleri kapsam dışındadır.
- Mesajlarım sayfasında örnek destek mesajı oluşturabilir, otomatik yanıtı açabilir ve okundu durumunu yeniden girişte görebilirsiniz.
- Hediye kartında tutar, gönderen, alıcı, e-posta ve gönderim tarihi seçilir. Yalnızca dijital kart içeren siparişlerde fiziksel adres ve kargo gerekmez. E-posta teslimatı simüle edilir.

İade, mesaj, kupon ve dijital sipariş kuralları canlı `kartal-yuvasi-ders` projesinde yayımlandı. Yayın sonrası kullanıcı izolasyonu geçici hesaplarla doğrulandı. [Teslim kontrol listesi](REQUIREMENTS_CHECKLIST.md)

## Sayfalar ve render modları

| Mod | Rotalar | Gerekçe |
|---|---|---|
| SSR | `/`, `/arama`, `/:category/:section?/:item?`, `/urunler/:slug`, `/markalar`, `/markalar/:slug`, `/kampanyalar`, `/satis-noktalarimiz` | Katalog ve mağaza içeriği ilk HTML'de bulunur. Fiyat ve arama sonuçları istek sırasında yüklenir. |
| SSR | `/hediye-karti`, `/seremoni`, `/seremoni/iletisim`, `/siparis-takip`, diğer tanınan bilgi makaleleri, 404 | Açıklamaları doğrudan açılabilir ve paylaşılabilir kılar. Tarayıcıya bağlı etkileşimler hidrasyondan sonra çalışır. |
| SSG | `/hakkimizda`, `/sikca-sorulan-sorular`, `/iletisim`, `/gizlilik-politikasi`, `/cerez-aydinlatma-metni`, `/iptal-ve-iade-kosullari`, `/uyelik-sozlesmesi`, `/kullanim-kosullari`, `/destek` | Seyrek değişen yardım içeriği statik HTML olarak hazırlanır. |
| CSR | `/c/cart-summary`, `/c/delivery`, `/c/payment`, `/c/order-summary`, `/giris`, `/kayit`, `/sifremi-unuttum` | Sepet ve kimlik akışları tarayıcı oturumuna bağlıdır. |
| CSR | `/hesabim`, `/hesabim/profil`, `/hesabim/adresler`, `/hesabim/favoriler`, `/hesabim/siparisler`, `/hesabim/siparisler/:id`, `/hesabim/yorumlar`, `/hesabim/iadeler`, `/hesabim/kuponlar`, `/hesabim/mesajlar`, `/hesabim/sifre-degistir` | Hesap verileri Firebase kimliğiyle istemcide alınır. |

Kategori örnekleri `/erkek/mac-urunleri/forma`, `/kadin`, `/cocuk`, `/bebek`, `/aksesuar`, `/futbol`, `/indirim` ve `/retro-koleksiyon`. Ek bilgi makalelerinin adresleri `src/data/serviceNavigation.ts` içindeki `articleSlugs` listesindedir.

## Klasörler

- `pages/`, `layouts/`, `middleware/` dosya rotalarını, dört yerleşimi ve navigasyon kurallarını oluşturur.
- `src/components/` atom, molecule, organism ve template katmanlarını içerir. `src/pages/` mevcut ekranları Nuxt rotalarında birleştirir.
- `src/stores/` Pinia durumunu, `composables/` ve `src/composables/` tekrar kullanılan arayüz ve veri işlemlerini, `types/` ortak TypeScript sözleşmelerini içerir.
- `server-api/` Express uygulamasını ve örnek katalog JSON dosyalarını içerir.
- `plugins/firebase.client.ts` tarayıcıda Firebase başlatır. `firestore.rules` profil, sepet, favori, adres, sipariş, iade, mesaj ve yorum izinlerini yönetir. Ürün yorumları herkese gösterilir.

## Doğrulama

```bash
npm run typecheck
npm test
npm run build
npm run generate
npm run test:browser
npm run audit:catalog
```

Katalog senaryoları ve statik ana sayfanın katalog verisiyle üretilmesi için Express’i ayrı terminalde `npm run api` ile açık tutun. `npm run audit:catalog`, çalışan yerel Express ile Nuxt’u karşılaştırıp 148 adres ve tüm markalar için toplamları `docs/KATALOG-TESLIM-SAYIMI.md` dosyasına yazar. Program varsayılan olarak Nuxt 4311 portunu kullanır. Tarayıcı testi Google Chrome ve çalışan Nuxt adresi kullanır. Emülatörler ve örnek hesap hazırken `npm run test:firebase` ile kullanıcı izolasyonunu, `KARTAL_FIREBASE=true` ile tarayıcı testinde giriş, sipariş ve adres ekranlarını da doğrulayabilirsiniz. Gerektiğinde `CHROME_PATH` ve `KARTAL_URL` ortam değişkenlerini ayarlayın. Üretim SSR çıktısı `node --env-file-if-exists=.env .output/server/index.mjs` ile açılır. Varsayılan katalog üst akışı `http://127.0.0.1:3001/api`; farklı adres için `NUXT_CATALOG_UPSTREAM` kullanılır. `generate` statik dosyaları `.output/public` içine yazar. Değişken katalog sonuçları için SSR çıktısı ve Express servisi birlikte çalıştırılır. Statik barındırmada `npm run generate` öncesinde `NUXT_PUBLIC_CATALOG_API` alanına tarayıcıdan erişilebilen Express adresini girin.

## Teslim kapsamı

Önceki projenin gezinme yapısı, sepeti ve ana sayfa yerleşimi korunarak görseller, marka adları ve katalog verileri örnek içerikle uyarlanmıştır. Canlı mağazanın ana gezinmesi ve açılır panelleri görsel referans olarak tarayıcıdan incelendi. Öğretim üyesi onayı, uzak depo erişimi ve sözlü savunma kullanıcı tarafından tamamlanır.

[4 dakika 45 saniyelik sessiz demo](docs/demo-video.mp4) · [Zaman kodlu anlatım](docs/VIDEO-ANLATIMI.md) · [Kısa proje raporu](docs/kisa-proje-raporu.pdf)

Ayrı teslim edilen 7 dakika 55 saniyelik sözlü anlatım, çekim sırasındaki `edeb6d4` sürümünü (96 commit) gösterir. Sonraki dört commit video hazırlama kaydını, sayfa başlıklarını ve geçişini, bilgilendirme içeriklerini ve teslim belgelerini kapsar. Kullanım koşulları mevcut dinamik bilgi sayfasıyla sunulduğu için sayfa dosyası sayısı değişmedi.

[Son teknik kontrol](REQUIREMENTS_CHECKLIST.md) · [Önceki teslim öz değerlendirmesi](docs/TESLIM-OZ-DEGERLENDIRME.md) · [148 adres ve marka sayımı](docs/KATALOG-TESLIM-SAYIMI.md) · [İlerleme](PROJECT_PROGRESS.md) · [Yapay zekâ günlüğü](AI-LOG.md)

Hedef mağazanın gözlemlenebilen sayfa ve pencereleri, yerel karşılıkları ve doğrulama sınırları [kapsam denetiminde](docs/KAPSAM-DENETIMI.md) yer alır. Ana sayfa ürün ve banner isteklerinin yükleme, boş sonuç, hata ve yeniden deneme durumları vardır. Teknik kanıtlar ve kalan bağımlılık bildirimleri [teslim kontrol listesinde](REQUIREMENTS_CHECKLIST.md) yer alır.
