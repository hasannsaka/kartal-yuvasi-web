# Video anlatımı — Kartal Yuvası | Ders Projesi

Bu metin 07:00 uzunluğundaki sessiz videoya sonradan okunabilir. Ekrandaki Türkçe başlıklar alt sahneleri işaretler. Canlı referansta üyelik, giriş veya sipariş işlemi yapılmaz.

| Zaman | Bölüm |
|---|---|
| 00:00–00:30 | Proje tanıtımı |
| 00:30–01:20 | Canlı referans ve yerel ana sayfa |
| 01:20–02:00 | Mega menü, kategori ve ürün listeleme |
| 02:00–02:40 | Arama, filtreleme ve sıralama |
| 02:40–03:20 | Ürün detayı, galeri ve beden |
| 03:20–04:00 | Forma kişiselleştirme |
| 04:00–04:40 | Firebase girişi ve favoriler |
| 04:40–05:20 | Sepet ve fiyat hesaplamaları |
| 05:20–06:10 | Adres, kargo ve ödeme |
| 06:10–06:40 | Sipariş onayı ve sipariş geçmişi |
| 06:40–07:00 | Mobil görünüm ve kapanış |

## 00:00–00:30 · Proje tanıtımı

Bu çalışma, Yalova Üniversitesi Web Programlama dersinde geliştirdiğim Kartal Yuvası öğrenci projesi. Uygulama Nuxt 3, TypeScript ve Pinia kullanıyor. Katalog verileri Express üzerinden geliyor, hesap özellikleri Firebase ile çalışıyor. Vitrindeki fotoğraflar ve marka grafikleri proje için üretildi. Mağaza ve Seremoni iletişim sayfaları ayrı. Seremoni ekranında kendi gezinmesi ve tarayıcıda doğrulanan bir form var. Form gerçek bir mesaj göndermiyor.

## 00:30–01:20 · Canlı referans ve yerel ana sayfa

Sol tarafta canlı Kartal Yuvası mağazası, sağ tarafta güncel yerel proje açık. İlk olarak aynı ekran genişliğinde üst gezinmeye ve kampanya alanına bakıyoruz. Kategori başlıklarının konumu ve kampanya görseline ayrılan alan, iki vitrinde de sayfanın ilk bölümünde. Yerel sürümde siyah, beyaz ve kırmızı tonlarla özgün ürün görselleri kullanılıyor. İki sayfayı aşağı kaydırınca kampanyalardan ürün vitrinlerine geçişi karşılaştırabiliyoruz. Canlı mağaza kendi kataloğunu, yerel proje ise Express’ten gelen örnek ürünleri gösteriyor. Bu bölümde resmî mağazada yalnızca sayfa görüntüleniyor ve kaydırılıyor.

## 01:20–02:00 · Mega menü, kategori ve ürün listeleme

Fare Erkek kategorisinin üzerine geldiğinde mega menü açılıyor. Menüde alt kategoriler ve onları destekleyen bir kampanya görseli yer alıyor. Kategoriye girince ürün kartlarında model, fotoğraf ve fiyat görünüyor. Kartlar bir ürün detayına açılıyor. Liste altındaki düğmeyle sonraki ürün grubu ekrana geliyor. Böylece ilk yüklemede tüm kategoriyi tek seferde göstermek gerekmiyor. Menü, kategori ve ürün sayfaları kendi rotalarından erişilebiliyor.

## 02:00–02:40 · Arama, filtreleme ve sıralama

Forma araması kataloga uygulanıyor ve eşleşen kartlar sonuç sayfasında listeleniyor. Ardından örnek olarak Erkek kategorisine dönüyorum ve filtre panelini açıyorum. Kartal Atölye markasını seçince liste yalnızca bu markadaki eşleşmeleri gösteriyor. Filtre seçimi URL’ye de yansıyor. Son adımda fiyatı düşükten yükseğe sıralıyorum. Ekrandaki ürünler aynı filtreyi koruyarak yeni sırada gösteriliyor.

## 02:40–03:20 · Ürün detayı, galeri ve beden

Ürün detayında fotoğraflar, fiyat, beden seçenekleri ve açıklamalar bir arada. Küçük fotoğrafı seçerek ürünün alternatif görünümüne geçiyorum. Ana fotoğrafa basınca galeri büyüyor. Galeri kapanınca satın alma alanına dönüp mevcut bedenlerden birini seçiyorum. Bu seçim, ürünü sepete eklerken ilgili satıra aktarılıyor. Renk seçenekleri ve benzer ürünler de detay sayfasında yer alıyor.

## 03:20–04:00 · Forma kişiselleştirme

Ana sayfadaki forma tasarım alanında forma grubunu seçiyorum. Sonra baskı sekmesine geçiyorum. İsim alanına Kartal, numara alanına on yazıyorum. Önizleme arka yüze geçiyor ve baskıyı formanın üzerinde gösteriyor. Bu, bir görsel dosyasıyla sınırlı bir tanıtım alanı değil. Form seçenekleri, ekrandaki baskı ve ürün verisiyle bağlantılı. Kullanıcı satın alma adımına geçmeden önce seçimini inceleyebiliyor.

## 04:00–04:40 · Firebase girişi ve favoriler

Burada yerel uygulamanın giriş ekranı açık. Deneme hesabına girerken kimlik bilgilerini kayıt dışında tuttum. Oturum açıldıktan sonra ürün detayındaki favori düğmesini kullanıyorum. Bu seçim oturumdaki kullanıcıya ait favori listesine kaydediliyor. Hesap alanındaki Favorilerim sayfasına geçtiğimde aynı ürün burada görünüyor. Firebase Authentication oturumu yönetiyor. Firestore kuralları kullanıcıya ait özel kayıtların erişimini hesap sahibine sınırlandırıyor.

## 04:40–05:20 · Sepet ve fiyat hesaplamaları

Örnek ürünü uygun bedenle sepete ekliyorum. Sepet sayfası seçilen ürünü, bedeni, adedi ve fiyat özetini gösteriyor. Artı düğmesiyle adedi değiştirince satır tutarı ve sepet toplamı yeniden hesaplanıyor. Kampanya indirimi varsa özet bölümünde ayrı gösteriliyor. Teslimat adımına geçmeden seçilen ürünleri ve gönderilecek miktarı burada kontrol edebiliyorum.

## 05:20–06:10 · Adres, kargo ve ödeme

Sepeti onaylayınca adres ve kargo ekranı açılıyor. Deneme hesabında bulunan örnek adresi seçiyorum. Adres alanları dolduruluyor. Standart ve hızlı kargo arasında geçiş yaptığımda gönderim bedelinin özete nasıl yansıdığı görülebiliyor. Ardından standart kargoyla ödeme ekranına geçiyorum. Burada simüle kart seçeneği var. Gerçek kart numarası veya ödeme bilgisi istenmiyor. Gösterilen tutarlar ve seçenekler, alışveriş akışını sınamak için yerel projeye ait.

## 06:10–06:40 · Sipariş onayı ve sipariş geçmişi

Onay ekranı örnek siparişin adresini, ürünlerini ve seçilen yöntemi gösteriyor. Siparişi onayladığımda uygulama bir deneme kaydı oluşturuyor. Sonra hesabın Siparişlerim bölümüne geçiyorum. Kayıt listede görünüyor ve detay ekranından tekrar açılabiliyor. Bu işlem canlı mağazaya sipariş iletmiyor.

## 06:40–07:00 · Mobil görünüm ve kapanış

Son olarak yerel uygulamayı mobil genişlikte açıyorum. Menü üstteki simgeyle açılıyor ve kategorilere dar ekranda erişilebiliyor. Böylece aynı katalog, hesap ve alışveriş yapısı farklı ekran boyutlarında kullanılabiliyor. İzlediğiniz için teşekkür ederim.
