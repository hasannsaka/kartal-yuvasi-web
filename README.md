# Kartal Yuvası | Ders Projesi

Bu site Yalova Üniversitesi Web Programlama dersi kapsamında hazırlanmış bir öğrenci projesidir. Resmî satış sitesi değildir.

Proje, Kartal Yuvası alışveriş akışını temel alır ve kategoriye göre gezinme, forma kişiselleştirme, sepet, ödeme ve hesap etkileşimlerini örnekler. Kartal Atölye, katalogdaki dokuz örnek ürün markasından biridir. Katalogda yerel örnek metin ve görseller, satın almada simüle ödeme ve kargo kullanılır.

## Çalıştırma

Node.js 22.22+ veya 24 LTS ile proje klasöründe aşağıdaki komutları çalıştırın. Windows PowerShell’de gerekirse npm yerine npm.cmd kullanın.

```bash
npm ci
npm run dev
```

Geliştirmede `npm run dev` tek komutla yerel Express API’yi ve Nuxt’u başlatır. `npm run api` ile önceden açılan proje API’si de kullanılabilir. Mağaza [127.0.0.1:3000](http://127.0.0.1:3000) adresindedir. Nuxt, tarayıcı katalog isteklerini kendi `/catalog-api` yolu üzerinden Express’e iletir.

Nuxt üretim sunucusunda farklı bir Express adresi için `NUXT_CATALOG_UPSTREAM` değerini verin. Sadece statik barındırma kullanılırsa `npm run generate` öncesinde `NUXT_PUBLIC_CATALOG_API` değerine dışarıdan erişilebilir Express adresini verin; Express ayrı bir süreçte çalışır.

### Yerel hesap ve örnek sipariş

1. Java 21 veya daha yenisiyle `npm run emulators` çalıştırın. Auth ve Firestore sırasıyla 9199 ve 8180 numaralı yerel portları kullanır.
2. `.env` içinde `NUXT_PUBLIC_FIREBASE_EMULATORS=true` ayarlayıp Nuxt'u yeniden başlatın.
3. `npm run seed:firebase` ile örnek kullanıcı, adres ve sipariş oluşturun.
4. `/giris` sayfasında `taraftar@example.invalid` ve `KartalDemo-2026` değerleriyle yerel hesaba girin. Örnek sipariş `/hesabim/siparisler/ornek-siparis` adresindedir.

Altı vitrin kategorisinde şeffaf zeminli özgün menü çekimleri kullanılır. Dokuz markada 261 katalog modeli ayrı fotoğrafa sahiptir. Menü, ürün, arama ve rota denetimi [katalog raporunda](docs/GORSEL-KATALOG-DENETIMI.md), önceki duyarlı yerleşim ölçümleri [karşılaştırma raporunda](docs/GORSEL-KARSILASTIRMA.md) yer alır.

### Canlı Firebase

Firebase Console’da web uygulaması kaydındaki dört istemci değerini yerel `.env` dosyasına girin ve `NUXT_PUBLIC_FIREBASE_EMULATORS=false` kullanın. Nuxt bu değerleri `runtimeConfig.public` üzerinden okur. Uygulamayı yeniden başlatın. Firestore için depodaki `firestore.rules` kurallarını yayımlayın. Canlı teslim projesi `kartal-yuvasi-ders`, Firestore bölgesi `europe-west3` ve plan Spark’tır.

Yerel `.env` dosyasına örnek hesap için `KARTAL_FIREBASE_TEST_EMAIL` ve `KARTAL_FIREBASE_TEST_PASSWORD` ekleyin. `npm run seed:firebase -- --live` örnek hesabı ve siparişi hazırlar. `npm run test:firebase -- --live` canlı hesap izolasyonunu geçici bir ikinci hesapla sınar. `--live` kullanılmadığında iki komut da emülatöre bağlanır.

## Sayfalar ve render modları

| Mod | Rotalar | Gerekçe |
|---|---|---|
| SSR | `/`, `/arama`, `/:category/:section?/:item?`, `/urunler/:slug`, `/markalar`, `/markalar/:slug`, `/kampanyalar`, `/satis-noktalarimiz` | Katalog ve mağaza içeriği ilk HTML'de bulunur. Fiyat ve arama sonuçları istek sırasında yüklenir. |
| SSR | `/hediye-karti`, `/seremoni`, `/siparis-takip`, diğer tanınan bilgi makaleleri, 404 | Açıklamaları doğrudan açılabilir ve paylaşılabilir kılar. Tarayıcıya bağlı etkileşimler hidrasyondan sonra çalışır. |
| SSG | `/hakkimizda`, `/sikca-sorulan-sorular`, `/iletisim`, `/cerez-aydinlatma-metni`, `/iptal-ve-iade-kosullari`, `/uyelik-sozlesmesi`, `/destek` | Seyrek değişen yardım içeriği statik HTML olarak hazırlanır. |
| CSR | `/c/cart-summary`, `/c/delivery`, `/c/payment`, `/c/order-summary`, `/giris`, `/kayit`, `/sifremi-unuttum` | Sepet ve kimlik akışları tarayıcı oturumuna bağlıdır. |
| CSR | `/hesabim`, `/hesabim/profil`, `/hesabim/adresler`, `/hesabim/favoriler`, `/hesabim/siparisler`, `/hesabim/siparisler/:id`, `/hesabim/yorumlar` | Hesap verileri Firebase kimliğiyle istemcide alınır. |

Kategori örnekleri `/erkek/mac-urunleri/forma`, `/kadin`, `/cocuk`, `/bebek`, `/aksesuar`, `/futbol`, `/indirim` ve `/retro-koleksiyon`. Ek bilgi makalelerinin adresleri `src/data/serviceNavigation.ts` içindeki `articleSlugs` listesindedir.

## Klasörler

- `pages/`, `layouts/`, `middleware/` dosya rotalarını, dört yerleşimi ve navigasyon kurallarını oluşturur.
- `src/components/` atom, molecule, organism ve template katmanlarını içerir. `src/pages/` mevcut ekranları Nuxt rotalarında birleştirir.
- `src/stores/` Pinia durumunu, `composables/` ve `src/composables/` tekrar kullanılan arayüz ve veri işlemlerini, `types/` ortak TypeScript sözleşmelerini içerir.
- `server-api/` Express uygulamasını ve örnek katalog JSON dosyalarını içerir.
- `plugins/firebase.client.ts` tarayıcıda Firebase başlatır. `firestore.rules` profil, sepet, favori, adres, sipariş ve yorum yazma izinlerini yönetir. Ürün yorumları herkese gösterilir.

## Doğrulama

```bash
npm run typecheck
npm test
npm run build
npm run generate
npm run test:browser
npm run audit:catalog
```

Katalog senaryoları için Express açık olmalıdır. `npm run audit:catalog`, çalışan yerel Express ile Nuxt’u karşılaştırıp 148 adres ve tüm markalar için toplamları `docs/KATALOG-TESLIM-SAYIMI.md` dosyasına yazar. Program varsayılan olarak Nuxt 4311 portunu kullanır. Tarayıcı testi Google Chrome ve çalışan Nuxt adresi kullanır. Emülatörler ve örnek hesap hazırken `npm run test:firebase` ile kullanıcı izolasyonunu, `KARTAL_FIREBASE=true` ile tarayıcı testinde giriş, sipariş ve adres ekranlarını da doğrulayabilirsiniz. Gerektiğinde `CHROME_PATH` ve `KARTAL_URL` ortam değişkenlerini ayarlayın. Üretim SSR çıktısı `node .output/server/index.mjs` ile açılır. `generate` statik dosyaları `.output/public` içine yazar. Değişken katalog sonuçları için SSR çıktısı ve Express servisi birlikte çalıştırılır.

## Teslim kapsamı

Önceki projenin gezinme yapısı, sepeti ve ana sayfa yerleşimi korunarak görseller, marka adları ve katalog verileri örnek içerikle uyarlanmıştır. Canlı mağazanın ana gezinmesi ve açılır panelleri görsel referans olarak tarayıcıdan incelendi. Öğretim üyesi onayı, uzak depo erişimi ve sözlü savunma kullanıcı tarafından tamamlanır.

[Demo videosu](docs/demo-video.mp4) · [Kısa proje raporu](docs/kisa-proje-raporu.pdf)

[Teslim öz değerlendirmesi](docs/TESLIM-OZ-DEGERLENDIRME.md) · [148 adres ve marka sayımı](docs/KATALOG-TESLIM-SAYIMI.md) · [İlerleme](PROJECT_PROGRESS.md) · [Yapay zekâ günlüğü](AI-LOG.md)
