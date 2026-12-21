# Teslim öncesi teknik kontrol

## Güncel teslim durumu

Teslim dalı son belge güncellemesiyle **100 commit** içerir. Sözlü anlatımın 06:40 civarında belirtilen 96 commit, çekimdeki `edeb6d4` sürümüne aittir. 04:45 süren karşılaştırmalı demo ve 07:55 süren sözlü anlatım ayrı teslimlerdir.

| Kalem | Doğrulanan sayı | Kaynak |
|---|---:|---|
| Sayfa dosyası | 33 | `pages/` altındaki `.vue` dosyaları |
| Nuxt layout | 4 | `layouts/` |
| Atom | 15 | `src/components/atoms/` |
| Molekül | 27 | `src/components/molecules/` |
| Organizma | 41 | `src/components/organisms/` |
| Pinia store | 7 | `src/stores/` |
| Composable | 8 | `composables/` ve `src/composables/` altında dörder dosya |
| Middleware | 4 | `middleware/` |
| Ürün | 261 | `server-api/data/products.json` |
| Kategori | 18 | `server-api/data/categories.json` |
| Marka | 9 | `server-api/data/brands.json` |
| Express API ucu | 15 | `server-api/app.ts` içindeki GET tanımları |
| Başarılı otomatik test | 14 | `npm test`, 0 hata |
| Merkezi tip ve arayüz | 34 | `types/` altında type ve interface tanımları |
| Statik bilgi ve yardım adresi | 9 | `nuxt.config.ts` içindeki staticPages |
| Git commit | 100 | `git rev-list --count HEAD` |

33 sayfa dosyası dinamik rotaları da kapsar. `/kullanim-kosullari` mevcut `pages/[article].vue` ile sunulur. Son statik üretimde ana sayfa ve dokuz bilgi sayfası için HTML ve veri dosyaları dahil 22 rota üretildi. Önceki katalog denetimindeki 148 kategori adresi ayrı bir ölçümdür.

### Teknik doğrulama ve teslim sınırları

- `npm test` 14/14 geçti. `npm run typecheck`, `npm run build` ve `npm run generate` başarıyla tamamlandı. Paket boyutu, Nitro önbellek modülü ve Windows sembolik bağlantılarıyla ilgili derleme uyarıları görüldü.
- Üretilen 10 HTML sayfasının başlığı benzersiz. Ana sayfa, arama, kategori, ürün, kampanya, markalar, hediye kartı aydınlatma ve kullanım koşulları adreslerinde HTML başlığı ile Open Graph başlığı karşılaştırıldı.
- `npm run test:browser` üretim sunucusunda geçti. Mobil, tablet, masaüstü, hızlı önizleme, arama, sepet, kuponlu sipariş, dijital hediye kartı, hata ekranları ve hidrasyon denetlendi. Bu turda Firebase hesap senaryoları yeniden çalıştırılmadı.
- Sayfa girişinde 120 ms opaklık geçişi var. Hareket azaltma tercihi etkinse geçiş uygulanmaz. Kullanım koşulları yardım menüsünde ve üyelik sözleşmesinde yer alır. Hediye kartı, teslimat, üyelik, iletişim ve iade açıklamaları güncellendi.
- Önceki denetimde canlı `kartal-yuvasi-ders` projesindeki Firestore kural yayını sonrası kullanıcı izolasyonu yedi özel veri yolunda doğrulandı. Ürün yorumları herkese gösterilir. Uygulamadaki sekiz koleksiyon yolu `users`, `carts`, `favorites`, `addresses`, `orders`, `reviews`, `returns` ve `messages`.
- Öğretim üyesinin hedef site onayı, depo erişimi ve sözlü savunma teslim aşamasında doğrulanır. Giriş gerektiren referans mağaza ekranlarının ve Seremoni iç sayfalarının tam görsel karşılaştırması kapsam denetiminde açık kalır. [Kapsam denetimi](docs/KAPSAM-DENETIMI.md)

### Önceki uygulama denetimi - fiyat ve indirim (`4b7d246`)


- 261 ürünün fiyatları Express, arama dizini ve vitrin kopyalarında karşılaştırıldı. KA-0001’in 619 TL ve KA-0005’in 919 TL eski fiyat alanları kendi güncel fiyatlarının altındaydı. Doğrulanamayan eski fiyatlar üç veri kaynağından da kaldırıldı. Güncel fiyatlar sırasıyla 1.850 TL ve 1.450 TL. Katalogda 52 gerçek indirimli ve 209 karşılaştırma fiyatı olmayan ürün var.
- Katalog indirimi, geçerli eski fiyatla güncel fiyat arasındaki farkın eski fiyata bölünmesiyle hesaplanır. İndirim listesiyle fiyat bileşeni aynı kuralı kullanır. Forma kampanyası katalogdaki baskısız ürün tutarına uygulanır. Sipariş özeti ve kayıt aynı kuruş hesabını kullanır. Eski fiyatlı forma sepet satırları, ilgili katalog ürünüyle eşleştiğinde sepet yüklenirken düzeltilir. Kayıtlı siparişler kendi tutarını korur.
- İki adet 1.850 TL deplasman forması, 650 TL/adet baskı, 1 TL hediye paketi, 1.000 TL hediye kartı ve 79 TL hızlı kargo içeren otomatik senaryoda kampanya indirimi 925 TL, ATOLYE10 indirimi 407,50 TL ve sipariş toplamı 4.747,50 TL çıktı.
- 14 otomatik test ve TypeScript denetimi geçti. Üretim çıktısında Chrome, 52 indirimli kartın fiyat ve oranlarını API ile eşleştirdi. KA-0001’in fiyatı ana sayfa, kategori, arama, önizleme, detay, favoriler ve sepette aynıydı. İki ürün, kupon ve hızlı kargo içeren fiziksel sipariş 3.409 TL, kargosuz hediye kartı siparişi 1.000 TL ile onaylandı. Oturumlu akışlar yerel Firebase emülatöründe geçti.
- Katalog denetiminde 148 kategori adresi, 9 marka ve 261 ürün galerisi doğrulandı. Nuxt üretim derlemesi ve statik üretim geçti. Statik üretim 20 sayfa ve veri rotası çıkardı.

## Denetim arşivi

Bu bölüm önceki sürümlerin sayımlarını ve o tarihte alınan test sonuçlarını saklar. 8 ve 9 testlik koşular, 29 sayfa gibi eski kaynak sayıları ve önceki bağımlılık taramaları kendi denetimlerine aittir.

### PDF Bölüm 1–6

| Gereksinim | Sonuç ve kanıt |
|---|---|
| Vue 3, Nuxt 3, Composition API, strict TypeScript | Nuxt 3.21.11 ve Pinia 4. Bu denetimde taranan 130 Vue dosyasının tamamı `script setup lang="ts"` kullandı. 56 TypeScript dosyasıyla birlikte taramada açık `any` bulunmadı. Ayrıca `types/commerce.ts` içinde 30 merkezi tip/arayüz. `tsconfig.json` ve `nuxt.config.ts` strict modu etkinleştiriyor. |
| Sayfa, yerleşim, yönlendirme | 29 dosya sayfası, dört Nuxt layout ve dört yerleşim bileşeni. Altı dinamik dosya, hesap ve ödeme altında iç içe rotalar. Dört middleware içinde giriş, konuk, dolu sepet ve eski rota korumaları. |
| Atomic Design | 15 atom, 26 molecule ve 36 organism. Önceki AST taraması atom/molecule’de store/API bağımlılığı, ters bileşen içe aktarımı veya template katmanında doğrudan veri erişimi bulmadı. Örnekler `BaseIcon.vue`, `ProductActions.vue`, `AppFooter.vue` ve `MainTemplate.vue`. |
| Pinia ve composable | Yedi store, sekiz composable. `src/stores/` altında auth, cart, favorites, catalog ve ui mevcut. |
| SSR 6, SSG 4, CSR 2 ve SEO | `nuxt.config.ts` içinde katalog grupları dışında on açık SSR rota kuralı, yedi SSG bilgi sayfası ve hesap, ödeme ve kimlik için CSR kuralları. Herkese açık ekranlarda `useStoreSeo` ve genel `useSeoMeta`; `README.md` rota ve gerekçe listesi içerir. Tarayıcı testi örneklenen akışlarda hidrasyon/konsol hatası bildirmedi. |
| Yükleme, hata ve boş durumlar | Aramada Chrome ile geciken istek, HTTP 503 ve eşleşmeyen sorgu test edildi. Yükleme, hata ve boş sonuç arayüzleri görüldü. Ana sayfa ilk katalog isteğini bekler, hata durumunda örnek veri ve durum mesajı gösterir. PDF’nin tüm veri çeken ekranlarda ayrı yükleme/hata/boş durum koşulu her ekran için bağımsız olarak doğrulanmadı. |
| Express, JSON, CORS ve örnek veri | `server-api/app.ts` içinde 15 GET ucu, CORS ve tipli yanıt sözleşmesi. Ürün, kategori, marka ve arama listelerinde filtre, sıralama ve sayfalama uygulanıyor. Yerel API 261 ürün, 18 kategori ve dokuz marka döndürdü. [Kategori adresleri](docs/KATALOG-TESLIM-SAYIMI.md). |
| Firebase Auth, 4+ Firestore koleksiyonu ve örnek sipariş | Altı koleksiyon yolu `users`, `carts`, `favorites`, `addresses`, `orders`, `reviews`. [İstemci eklentisi](plugins/firebase.client.ts) `.env` ve `runtimeConfig.public` ile çalışıyor. `kartal-yuvasi-ders` Spark projesi, Analytics kapalı, Firestore Frankfurt. Son canlı test örnek siparişi okudu, yabancı hesabın özel kayıtlara erişimini reddetti. Yorum okuma açık, yorum değiştirme sahiplikle sınırlı. Emülatör akışı önceki kurulumda doğrulandı. Bu turda temiz klonda canlı Firebase sınandı. |
| Formlar ve duyarlılık | `AuthForm.vue`, `AddressBook.vue`, `CheckoutDemoPage.vue` içinde giriş, kayıt, adres ve ödeme için istemci doğrulaması ve hata mesajları. Tarayıcı paketi 390, 768, 1440 ve 1920 pikselde işlevsel kontroller çalıştırdı. |
| Referans, kapsam ve etik | Yerel katalog, özgün örnek görseller ve simüle stok/kargo/ödeme kullanılır. Katalog veri akışı kaynakta yerel Express’e gider. Hedef sitenin tüm güncel ekranlarının ve birebir görsel benzerliğin doğrulanması bu teknik tura dahil değildi. Site onayı öğretim üyesine bağlı. |
| Ortam ve gizlilik | `.env.example` dört boş web istemcisi alanı, emülatör seçeneği ve boş canlı test hesabı alanları içeriyor. `git rev-list --objects --all` ile erişilebilir 1.099 blob tarandı. Ortam dosyası olarak yalnızca şablon bulundu. Mevcut canlı Firebase web anahtarı, canlı test parolası ve taranan yaygın kimlik bilgisi desenleri için eşleşme yok. Ayrılmış `example.invalid` alanındaki örnek kullanıcı adı ve emülatörün yerel deneme bilgileri kasıtlı örnek veridir. `.env` Git tarafından dışlanıyor. |

### PDF Bölüm 7

| Zorunlu grup | Kaynak ve test kanıtı |
|---|---|
| Alışveriş | `/`, kategori, `/arama`, `/urunler/:slug`, `/markalar/:slug`, `/satis-noktalarimiz`, `/kampanyalar`, `/indirim`. Galeri, varyant, benzer ürün, yorum, marka filtresi, fiyat sırası ve 12 → 24 ürün yükleme mevcut. |
| Satın alma | `/c/cart-summary`, `/c/delivery`, `/c/payment`, `/c/order-summary`. Tarayıcı testinde adres → kargo → simüle ödeme → onay ve geçersiz adres/ödeme dalları çalıştı. |
| Kimlik ve hesap | `/giris`, `/kayit`, `/sifremi-unuttum` ve `/hesabim/**`. Profil, sipariş liste/detay, adres, favori ve yorumlar mevcut. Canlı izolasyon testi kayıt, giriş ve çıkışı kapsıyor. Canlı hesap kontrolleri sepet/favori kalıcılığı, adresler ve örnek siparişi kapsıyor. |
| Bilgi | Hakkımızda, SSS, yardım, iletişim, çerez ve gizlilik bilgilendirmesi, iade koşulları ve üyelik/kullanım sözleşmesi. Gizlilik takma adı `/cerez-ve-gizlilik-politikasi`, çerez aydınlatmasına yönlenir. |
| Sistem ve pencereler | Bilinmeyen rota HTTP 404, `error.vue` genel hata. Mini sepet, mobil menü, mobil filtre, adres ekleme/düzenleme, giriş modalı, hızlı önizleme ve toast mevcut. Tarayıcı senaryosu 404, genel hata ve alışveriş pencerelerini kontrol etti. Adres penceresi canlı hesap turunda ve önceki hesap senaryosunda kullanıldı. |

### PDF Bölüm 8–11 ve teslim eki

| Kalem | Durum |
|---|---|
| AI şeffaflığı | AGENTS.md teknoloji ve katman, isimlendirme, strict TS ve yasakları tanımlar. AI-LOG.md en az 10 anlamlı istem, araç ve doğrulama kaydı içerir. Günlükte doğrulama ve düzeltme adımları yer alır. |
| Teslim belgeleri | README, örnek ortam dosyası, örnek JSON ve bir sayfalık kısa rapor mevcut. Demo 4:45, sessiz 1920×1080 MP4. Canlı mağaza ve güncel Nuxt projesi yedi ekranda yan yana gösterilir. Simüle alışveriş akışı yerel projede tam ekran kaydedildi. [Zaman kodlu anlatım](docs/VIDEO-ANLATIMI.md). |
| Git ve erişim | Teslim dalı 50 commit alt sınırını karşılıyor. GitHub eski depo adını [güncel teslim dalına](https://github.com/hasannsaka/kartal-yuvasi-web/tree/main) yönlendiriyor. Kimlik doğrulanmış Git sorgusu gönderilen commit’i güncel adreste doğruladı. Oturumsuz sorgu yetki istedi. Öğretim üyesinin GitHub hesabının erişimi ayrıca doğrulanmalı. |
| Öğretim üyesi ve savunma | Site onayı ve sözlü savunma repodan doğrulanamıyor. PDF’nin rubriği uygulandı; önerilen takvim ve isteğe bağlı bonuslar zorunlu teknik koşul olarak sayılmadı. |

### Önceki kurulum ve test sonuçları

| Kontrol | Sonuç |
|---|---|
| `npm ci` | Geçti. GitHub klonu, bekleyen bağımlılık commit’ine fast-forward edildi ve Node 24.24.0 ile sıfırdan kuruldu. npm kullanım dışı bağımlılık ve kurulum betiği uyarıları verdi. |
| `npm test` | Geçti. 8 test, 0 hata. |
| `npm run typecheck` | Geçti. |
| `npm run build` ve `npm run generate` | İkisi de çıkış 0. Generate, 18 sayfa ve veri rotası üretti. Ürün işaretlemesi içeren statik ana sayfa ile SEO etiketli yedi bilgi sayfası dosya üzerinden doğrulandı. Paket boyutu ve Nitro cache-driver çözümleme uyarıları var. Son temiz kurulumda üretim Nuxt sunucusu 4333 ve klondaki Express 4334 portunda çalıştırıldı. |
| `npm run test:browser` | Geçti. Son üretim çıktısında mobil/tablet/masaüstü, hızlı önizleme, aramadan sipariş onayına alışveriş, SSG ve 404 geçti. Ek Chrome senaryosunda gecikme, HTTP 503 ve boş arama sonucu doğrulandı. |
| `npm run test:firebase -- --live` | Temiz klonda geçti. Canlı ayarlar Git dışındaki yerel ortam dosyasından okutuldu. Auth, örnek sipariş ve Firestore okuma/yazma izolasyonu doğrulandı. Test sırasındaki `PERMISSION_DENIED` mesajları beklenen olumsuz senaryolardı. |
| `npm audit --omit=dev` | Son bağımlılık denetiminde üretim ağacı 11 bildirim verdi (1 yüksek, 10 orta). Tam ağaçta 1 yüksek ve 23 orta bildirim kaldı. `8638e01` uyumlu Nitro yamasını içerir. |

### İletişim sayfalarının önceki doğrulaması

`45e830f` ile `/seremoni/iletisim` ve `/iletisim` ayrı arayüzler sunuyor. 390 ve 1440 px Chrome testlerinde gerekli alan, hatalı girdi, geçerli yerel onay ve yatay taşma kontrol edildi. 8 otomatik test ve typecheck geçti.

### Önceki denetimdeki kalan maddeler

| Konu | Durum |
|---|---|
| Hedef site onayı, GitHub teslim erişimi ve savunma | Öğretim üyesi ve öğrenci tarafından doğrulanacak. |
| Hedefin tüm güncel arayüzleri ve demo kanıtı | Kamuya açık işlevler ve yerel karşılıklar [envanterde](docs/KAPSAM-DENETIMI.md). Kimlik gerektiren canlı hesap içerikleri ve Seremoni alt alanının iç sayfaları doğrulanamadı. Video ana ekranları ve çekirdek alışveriş akışını gösteriyor. |
| Veri durumları | Ana sayfa, kategori, arama, ürün ve benzer ürünler, marka ve kampanya verileri ile hesap listelerinde yükleme, hata ve boş sonuç ayrı gösterilir. Teslimattaki kayıtlı adres hatası, adresi elle girme akışını engellemez. |
| Bağımlılık bildirimleri | Üretim ağacında 1 yüksek ve 10 orta bildirim açık. Yüksek `tar` bulgusunun yaması mevcut tüketicinin akış API’sini değiştiren ana sürümde. |

### Kapsam düzeltmelerinin doğrulanması

| Denetim | Sonuç |
|---|---|
| Node 24 ile `npm test` ve `npm run typecheck` | 8 test geçti. TypeScript denetimi çıkış 0. |
| Nuxt üretim derlemesi ve statik üretim | `build` ve `generate` geçti. Statik üretimde 20 sayfa ve veri rotası, bunların içinde sekiz bilgi sayfası. Vite paket boyutu ve Nitro önbellek çözümleme uyarıları görüldü. |
| Üretim sunucusunda yerel HTTP | Ana sayfa ilk HTML, gizlilik politikası, 11 yönlendirme ve bilinmeyen ürün için HTTP 404 geçti. |
| Chrome | 390, 768, 1440 ve 1920 px, alışveriş akışı, hesap ekranları ve adres pencereleri geçti. Ana sayfa loading, boş yanıt, hata ve tekrar deneme senaryoları geçti. Hidrasyon ve konsol hatası kaydedilmedi. |
| Firebase emülatörü | Örnek hesap/sipariş, kullanıcı izolasyonu ve geçici bir kullanıcıyla yeniden kimlik doğrulama ve şifre değiştirme geçti. |

### Bölüm 7 kapsam denetimi

- Chrome senaryosu ana sayfa, arama, kategori filtreleri ve sayfalama, ürün detay ve galeri, marka liste ve detay, mağaza ve kampanya, sepetten sipariş onayına misafir alışverişi, giriş/kayıt/şifre sıfırlama, hesap bölümleri, statik bilgi sayfaları ve 404/genel hatayı kapsar.
- Mini sepet, mobil menü ve filtre, giriş penceresi, hızlı önizleme, bildirim ve adres ekleme/düzenleme pencereleri çalıştırıldı. Emülatörde geçici adres ekleme, düzenleme ve silme, ürün yorumundan giriş sonrası ürüne dönüş ve favoriye ekleme/çıkarma kontrol edildi.
- Yerel gezinmede 158 bağlantı başarılı yanıt verdi. Ek katalog denetiminde 148 kategori adresi, 9 marka ve 261 ürün galerisi doğrulandı. Örnek veriler, görseller, Firebase yapılandırması ve demo dosyası değişmedi.
- Sekiz katalog isteğinin boş ve hatalı yanıtları yerel üretim HTML’inde doğrulandı. Chrome ana sayfada bekleme ve yeniden denemeyi de sınadı. Node 24 ile sekiz otomatik test, TypeScript denetimi, Nuxt derlemesi ve statik üretim geçti.

### İade, kupon, mesaj ve hediye kartı doğrulaması

| Kontrol | Sonuç |
|---|---|
| Boş çalışma kopyasında `npm ci` | Node 26 ve yerel npm önbelleğiyle 1.240 paket kuruldu. |
| `npm test` ve `npm run typecheck` | Dokuz otomatik test ve TypeScript denetimi geçti. Kuponun kampanya sonrası hesaplanması ve dijital kartın indirim dışında kalması test edildi. |
| `npm run build` ve `npm run generate` | Üretim derlemesi ve 20 statik sayfa/veri rotasının üretimi geçti. |
| Chrome ve üretim sunucusu | Misafir ve oturumlu fiziksel siparişler ile kargosuz hediye kartı siparişi onaya ulaştı. Kuponun reddi, uygulanması ve kayıtlı siparişte görünmesi doğrulandı. İade talebi oluşturuldu ve iptal edildi. Destek yanıtı açıldı ve okundu durumu sayfa yeniden açıldığında korundu. |
| Yerel Auth ve Firestore emülatörleri | Örnek hesap ve sipariş oluşturuldu. Yeni koleksiyonların sahiplik kuralları, dijital siparişin kaydı ve dijital siparişe iade talebi açılmaması doğrulandı. |
