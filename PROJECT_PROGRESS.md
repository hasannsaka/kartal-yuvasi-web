# Proje ilerlemesi

## Taban ve plan

Mevcut Nuxt çalışma kopyası yeni klasöre alındı. Kaynak çalışma kopyasında Vue sürümünden kalma tek Git commit'i ve commit edilmemiş Nuxt geçişi vardı. Bu depodaki commit'ler, yeni klasöre işlevsel parçalar halinde yapılan aktarımı ve düzeltmeleri kaydeder.

1. Nuxt kabuğu, rotalar, layout'lar ve tip sözleşmeleri.
2. Express API, yerel örnek katalog ve varlıklar.
3. Arama, listeleme, ürün galerisi, forma baskısı ve sepet.
4. Firebase oturumu, hesap, adres, yorum ve simüle ödeme.
5. Tip denetimi, API testleri, tarayıcı yolculuğu ve teslim belgeleri.

## Doğrulama

- `npm ci` kurulumuyla yerel bağımlılıklar yeniden kuruldu.
- Test paketi Express uçlarını, tutarlı hata kodlarını, fiyat filtresini, sayfalamayı, indirim ve hediye paketi hesabını, favorileri ve forma numarasını kapsar.
- Chrome testi 390, 768 ve 1440 pikselde çalıştırıldı. Mobil menü, hızlı önizleme, arama, ürün, sepet, ödeme ve sipariş onayı denendi. Hidrasyon hataları, işlenmemiş istisnalar ve eksik görseller kontrol edildi.
- `nuxt build` ve `nuxt generate` tamamlandı. Statik çıktı ana sayfayı ve bilgi sayfalarını içeriyor.
- Firebase örnek veri komutu iki kez çalıştırıldı. Chrome'da örnek hesabın girişi, sipariş detayı ve adres ekranı açıldı. Örnek siparişin kullanıcı tarafından okunması ve diğer kullanıcının sipariş okuma ile sepet yazma girişimlerinin reddedilmesi emülatörde doğrulandı.
- Öğretim üyesi onayı, dış depo erişimi ve sözlü savunma kullanıcıya aittir.


## Siyah-beyaz vitrin düzenlemesi

- GitHub ve yerel 62 commit’lik başlangıç ucu eşleştirildi. Değişiklikler Desktop/web yeni içine yapıldı.
- Önceki Vite çıktısı ve Nuxt ayrı portlarda açıldı. Chrome 1920, 1440, 768 ve 390 px ölçümleri alındı.
- Asıl katalog kesintisi çalışmayan Express sürecinden kaynaklanıyordu. Yerel başlatıcı ve aynı kökenli Nuxt katalog yolu eklendi.
- Siyah-beyaz-kırmızı renkler, özgün kartal işareti, 16 ürün çekim grubu ve altı kampanya görseli teslim edildi. Hızlı önizleme kart yerleşimini değiştirmeyecek şekilde konumlandırıldı.

## Katalog ve menü denetimi

- Eski proje ile canlı mağazadaki ana menü sıraları ve görünür mega menü bağlantıları karşılaştırıldı. Altı kategori için kampanya çekimleri kullanıldı.
- Görünür bağlantıların ve ilgili eski alt kategorilerin ürün grupları doğrulandı. 230 modelin her birine özgün ürün çekimi atandı. Ürün detayları, arama, hızlı önizleme ve sepet aynı ürün kaydını kullanır.
- Görsel doğrulamanın ayrıntıları [katalog denetiminde](docs/GORSEL-KATALOG-DENETIMI.md) kayıtlıdır.

## Teslim denetimi

- Yedi şeffaf mega menü görseli, 31 farklı ürün modeli ve 148 bağlantının sayımı hazırlandı.
- Sayfa, layout, Atomic Design, SSR, SSG, CSR, form ve Firebase gereksinimleri kaynakla ve çalışma zamanı testleriyle denetlendi.
- Ayrıntılı kanıtlar [teslim öz değerlendirmesi](docs/TESLIM-OZ-DEGERLENDIRME.md) ve [katalog tablosunda](docs/KATALOG-TESLIM-SAYIMI.md) yer alır.
