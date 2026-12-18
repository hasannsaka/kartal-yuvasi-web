# Siyah-beyaz vitrin karşılaştırması

Karşılaştırma `WEB PROJE/kartal-yuvasi` içindeki yerel Vite çıktısı (4310) ile `Desktop/web yeni` içindeki Nuxt uygulaması (4311) arasında yapıldı. Başlangıçtaki yerel commit ve GitHub `main` ucu `1f72a95df3e74d59de7442be9301bf7a5149670e` ve geçmiş 62 committi. Eski klasör tarayıcıya salt okunur dosya sunucusuyla açıldı. Canlı referans mağazaya otomatik istek gönderilmedi.

Ödev belgesinin 3. bölümündeki görsel benzerlik yerleşim, renk, tipografi, boşluk, bileşen davranışı ve duyarlı görünüm üzerinden değerlendirildi. Vitrindeki örnek ürün verileri, kurgusal marka ve özgün görseller korundu. Yeni görsellerin dosya özetleri eski projenin görsel arşiviyle karşılaştırıldı ve birebir dosya eşleşmesi bulunmadı.

## Chrome ölçümleri

Chrome dört genişlikte, her proje için 27 rota ve 10 etkileşim denemesiyle çalıştırıldı. Ölçümler Vue hazır olduğunda `getComputedStyle` ve `getBoundingClientRect` ile alındı. Yatay belge taşması saptanmadı. Aşağıdaki değerler CSS pikselidir. Tek değer iki projede de ölçülen sonucu gösterir.

| Ölçüm | 1920 px | 1440 px | 768 px | 390 px |
|---|---:|---:|---:|---:|
| Vitrin başlığı, yükseklik | 131 | 131 | 52 | 52 |
| Kartal işareti ve yazının toplam kutusu | 205 × 40 | 205 × 40 | 112 × 22 | 112 × 22 |
| Ana slider, yükseklik | 836 | 626 | 910 | 456 |
| Ana sayfa ilk ürün kartı, yükseklik | 438 | 413 | 371 | 298 |
| Kategori araç çubuğu, yükseklik | 54 | 54 | 54 | 52 |
| Kategori ilk ürün kartı, yükseklik | 823 | 631 | 539 | 338 |
| Ürün detay galerisi, yükseklik | 777 | 777 | 993 | 540 |
| Forma tasarım bölümü, yükseklik | 652 | 652 | 85 | 85 |
| Sepet başlığı, yükseklik | 70 | 70 | 70 | 153 |
| Teslimat içeriği, eski → yeni | 395 → 622 | 395 → 622 | 395 → 622 | 643 → 967 |

Mağaza metninde Fira Sans ve 15 px temel yazı boyutu korundu. İlk ölçümde sepet başlığı 1440 px’de 170, 390 px’de 248 px yüksekliğindeydi. Özgün yatay işaretle eski ölçüsüne döndü. Hızlı önizleme düğmesi kartın üstüne alınarak ürün sıralarına ek yükseklik bindirmesi giderildi. Teslimat ekranı doğrulamalı adres ve kargo alanlarını, sipariş tutarını ve kayıtlı adres seçimini içerdiği için daha uzundur.

Ana sayfa, kategori, arama, ürün, sepet, teslimat, ödeme, onay, hesap, giriş, kayıt, parola sıfırlama, satış noktaları, sipariş takibi, hediye kartı, seremoni, marka/kampanya, yardım, yasal bilgi ve 404 görüntülendi. Mega menü, mobil menü, arama, mini sepet, hesap modalı, filtre, hızlı önizleme, beden tablosu, mobil forma tasarımı ve çerez tercihi açılarak kontrol edildi. Hızlı önizleme ve Firestore’a bağlı hesap alt sayfalarının eski sürümde doğrudan karşılığı yok. Hesap ekranları ve adres pencereleri emülatörle ayrıca sınandı.

## Görsel kaynakları

Görseller `public/images/studio/` altındadır. Logo bağımsız çizilmiş siyah-beyaz kartal işaretidir. Ürün görselleri ve kampanya fotoğrafları yerleşik ImageGen ile üretildi. Ürün türüyle fotoğraf eşleşmesi otomatik testte denetlenir.

| Görsel grubu | Üretim istemi |
|---|---|
| `piece-0`–`piece-7` | 4 × 2 beyaz fonlu katalog çekimi. Çubuklu, siyah ve beyaz formalar, siyah ve beyaz tişört, siyah kapüşonlu, gri sweatshirt ve siyah-beyaz antrenman ceketi. Markasız önden ürün fotoğrafları. |
| `piece-8`–`piece-15` | Beyaz fonda siyah şort, bebek body, bere, spor çantası, şapka, uzun antrenman altı, sırt çantası ve iki renkli atkı. Her nesne kendi karesinde. |
| Forma arkaları ve `print-*` | Aynı renk düzeninde üç boş forma arkası ve baskı önizlemesi için ön/arka eşleşmeleri. Forma üzerinde isim, numara ve marka bulunmasın. |
| `hero-season*` | Derin kırmızı fon ve markasız spor giyim. Solda iki kurgusal model, sağda başlık için kırmızı negatif alan. |
| `stadium`, `hero-training`, `hero-tribun` | Siyah-beyaz stadyum ışığı, kızıl yan aydınlatmalı antrenman ve siyah-beyaz tribün atkıları. Üç özgün panoramik çekim. |
| `hero-matchday`, `hero-retro` | Stadyumda siyah-beyaz antrenman giysileri ve beton soyunma odasında çubuklu retro formalar. Markasız iki farklı kompozisyon. |

## Katalog bağlantısı

3001 portunda Express dinlemediği için SSR ana sayfası katalog hatasını gösteriyordu. `npm run dev` artık yerel Express sürecini başlatır. Hibrit Nuxt çalıştırmasında katalog çağrıları `/catalog-api` yolundan gerçek Express uçlarına iletilir. Tarayıcı isteği ile SSR isteği aynı yolu kullanır. Sağlık ucu, liste sorgusu, eksik ürünün 404 yanıtı ve veriyle açılan ana sayfa ayrı ayrı denetlendi.

## Son doğrulama

- TypeScript denetimi, 6 otomatik test, Nuxt üretim derlemesi ve statik üretim başarıyla tamamlandı. Statik ana sayfa banner ve gerçek Express katalog verisiyle üretildi. Yedi bilgi sayfasının HTML dosyaları mevcut.
- Chrome alışveriş senaryosu ve Firestore kullanıcı izolasyonu geçti. Yerel Firebase hesabıyla dört genişlikte profil, sipariş listesi ve detayı, adres penceresi, favoriler ve yorum ekranı açıldı. Forma beden uyarısı da görüntülendi.
- Canlı Firebase ve öğretim üyesinin onayı bu çalışma kapsamında doğrulanmadı. Mevcut demo videosu önceki görünümü kaydeder.
