# Sayfa ve pencere kapsamı

Karşılaştırma Kartal Yuvası’nın kamuya açık Türkçe mağaza gezinmesi, görünür hesap bağlantıları, yardım sayfaları ve konuk alışverişi üzerinden yapıldı. Tarayıcıda giriş penceresi ve boş mini sepet açıldı. Yerel proje eğitim amaçlı örnek katalog ve simüle sipariş kullanır. Canlı mağazada hesap açma, form gönderme, sepete ürün ekleme veya ödeme yapılmadı.

| Hedefte görülen işlev | Projedeki karşılık ve inceleme sonucu |
|---|---|
| Ana vitrin, kategori menüleri ve sezon koleksiyonları | `/`, kategori ve koleksiyon rotaları, masaüstü mega menüsü, mobil menü. Ana sayfa ürün ve banner isteklerinin yükleme, boş, hata ve yeniden deneme durumları ayrı. |
| Kategori, arama, marka ve kampanya | Dinamik kategori rotaları, `/arama`, `/markalar`, `/kampanyalar`, `/indirim`. Örnek katalogda filtreleme, sıralama ve ek sonuç yükleme var. Kategoriler ve markalar [katalog sayımında](KATALOG-TESLIM-SAYIMI.md). |
| Ürün detayı ve forma tasarlama | `/urunler/:slug`, galeri ve büyütme, beden rehberi, varyant, yorum, benzer ürün, baskı önizleme ve onay. Mevcut arşiv tablosundaki **948** eski ürün adresi **21 geçerli kategori hedefine** ayrılıyor. Örnek bir arşiv adresi HTTP 301, bilinmeyen bir ürün HTTP 404 döndürdü. Canlı mağazanın tüm ürünleri tek tek sayılmadı. |
| Sepet ve konuk alışverişi | Mini sepet, ürün kaldırma onayı, hediye paketi, `/c/cart-summary`, teslimat ve kargo, `/c/payment`, `/c/order-summary`. Eski konuk alışverişi adresi mevcut teslimat adımına gider. |
| Giriş ve üyelik | Açılır giriş ve kayıt paneli, `/giris`, `/kayit`, `/sifremi-unuttum`. Yerel Auth oturumu emülatörle denenebilir. |
| Hesap menüsü | `/hesabim/**` altında profil, adres ekleme/düzenleme, favoriler, sipariş liste/detay ve yorumlar. İade, kupon, mesaj ve şifre değiştirme için ayrı korumalı sayfalar ve eski adres yönlendirmeleri var. İade sayfası mevcut örnek forma, mesaj sayfası iletişim örneğine açılır. İade, kupon ve mesaj sayfaları örnek boş durum sunar. Gerçek mağazanın giriş sonrası hesap içeriği doğrulanamadı. |
| Hediye kartı ve sipariş takibi | `/hediye-karti` tutar ve örnek alıcı seçip kartı yerel sepete ekler. `/siparis-takip` örnek sipariş zaman çizelgesi sunar. Canlı hediye kartı e-posta ve teslimat tarihi kabul eder. Yerel uygulama bu alanları hazır senaryolarla temsil eder. |
| Mağaza dizini | `/satis-noktalarimiz` il/ilçe seçimi, liste ve harita içerir. Canlı mağaza ayrıca cihaz konumu isteyebilir. Yerel sayfa konum izni yerine örnek bölgeleri kullanır. |
| Kurumsal ve yardım | Hakkımızda, SSS, iletişim, mesafeli satış, iade koşulları, kullanım koşulları, franchise, korsan ihbar, cayma ve yurt dışı kargo. `/gizlilik-politikasi` örnek uygulamanın veri kullanımını açıklar. Çerez tercihleri hem sayfa hem açılır pencere olarak var. |
| Seremoni | Yerelde `/seremoni` ve `/seremoni/iletisim` var. Canlı alt alanın bu denetimdeki doğrulama ekranı nedeniyle iç sayfalarının tamamı karşılaştırılamadı. |
| Ekrana özel pencereler | Mobil filtre, galeri, beden rehberi, hızlı ürün önizleme, adres düzenleme, bildirim, çerez tercihleri, hediye paketi ve destek paneli yerelde karşılanıyor. Canlı hizmet asistanı yerel destek seçenekleriyle temsil ediliyor. Canlı kampanya sayacı ve dönemsel promosyon pencereleri mağazadaki kampanyayla değişebilir. |
| Sistem durumları | Yerel HTTP 404 ve genel hata ekranı var. Ana veri akışlarının durumları ayrı sınanır. |

Kamuya açık kaynaklar ve örnek ekranlar

- [Mağaza ana sayfası ve gezinme](https://www.kartalyuvasi.com.tr/)
- [Satış noktaları](https://www.kartalyuvasi.com.tr/satis-noktalarimiz)
- [Hediye kartı](https://www.kartalyuvasi.com.tr/hediyekarti)
- [Konuk alışverişi](https://www.kartalyuvasi.com.tr/uyeliksiz-alisveris)
- [SSS](https://www.kartalyuvasi.com.tr/sikca-sorulan-sorular)
- [Seremoni](https://seremoni.kartalyuvasi.com.tr/)
