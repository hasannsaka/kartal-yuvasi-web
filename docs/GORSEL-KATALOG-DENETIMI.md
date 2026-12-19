# Katalog görselleri ve gezinme denetimi

Başlangıç GitHub `main` ucu `1313ab8` ve geçmiş 67 commit. Eski Vite projesi 4310 portunda salt okunur olarak, yeni Nuxt projesi 4311 portunda çalıştırıldı. Eski vitrindeki menü görselleri, yedi kategori kartı, altı slider görseli, iki çift kampanya alanı ve örnek ürün fotoğrafları incelendi. Canlı mağazanın genel gezinmesi normal tarayıcı kullanımıyla gözlemlendi. [Canlı gezinme referansı](https://www.kartalyuvasi.com.tr/)

## Gezinme ve ürün içeriği

| Ana menü | Görünür içerik |
|---|---|
| Futbol | Maç ürünleri ile kamp ve antrenman için iki kampanya |
| Erkek | Kısayollar, maç ürünleri, giyim, aksesuar |
| Kadın | Kısayollar, maç ürünleri, giyim, aksesuar |
| Çocuk | Kısayollar, maç ürünleri, antrenman, giyim, aksesuar, kırtasiye |
| Bebek | Kısayollar, giyim, aksesuar |
| Aksesuar | Kısayollar, aksesuar, ev tekstili, hobi ve oyuncak |
| Seremoni ve İndirim | Açılır paneli olmayan doğrudan bağlantılar |

Canlı mağazada 1276 px görünüm alanında Futbol paneli 262 px, normal paneller 410 px ölçüldü. Futbol paneli eski yerel projenin 305 px değerinden canlı değere indirildi. Diğer panellerde 410 px yerleşim ve sütun yapısı korundu. Mobilde alt menüler dokunarak açılır. Canlı menüde görünmeyen eski alt bağlantılar, ilgili ürünü arayanlara açık eski adresler olarak korundu.

64 örnek ürünle boş veya yanlış bağlanmış gezinme grupları dolduruldu. Bebek seçkilerinde body, set, elbise ve önlük. Aksesuar ve ev tekstili seçkilerinde örgü ürün, çanta, kupa ve ev tekstili. Çocuk kırtasiyesinde okul çantası ve matara. Kamp antrenmanında eşleşen sweatshirt ve antrenman altları bulunur. İndirim listesine fiyatı eski fiyatın altında olan ürünler girer.

366 eski ürün adresi, türü, hedef kitlesi ve rengi eşleşen fotoğraflı örneklere bağlı. 948 eski ürün adresi güvenilir ana kategoriye ya da alt gruba yönlenir. Katalogda doğrulanabilir karşılığı olmayan 123 arşiv adresi ürün bulunamadı yanıtını gösterir. Bunlar görünür menü bağlantıları değildir.

## Özgün fotoğraflar

[Ürün fotoğrafları](../public/images/catalog/) ve [kampanya görselleri](../public/images/campaigns/) yerleşik ImageGen ile üretildi. Eski proje ve canlı mağaza yerleşim, ürün türü ve kompozisyon için referans alındı. Fotoğraf ve marka varlıkları aktarılmadı. Görseller kartal motifleri, çizgiler, nakışlar ve kurgusal amblemlerle üretildi.

| İstem grubu | Üretim yönergesi |
|---|---|
| Ürün katalogları | Açık gri stüdyo, gölge ve kumaş dokusu. Ürün koduna göre tam ürün, doğru yaş grubu ve renk, farklı orijinal kartal grafiği, dikiş ve çizgi düzeni. |
| Kişiselleştirilen formalar | Yetişkin ve çocuk için farklı kesim ve desen. Çubuklu, siyah ve beyaz-kırmızı modellerin eşleşen ön ve arka görünümleri. Arkada isim ve numara için alan. |
| Mega menüler ve kategori kartları | Erkek, kadın ve çocuk spor çekimi, body ve bebek takımı, atkı-bere-çanta kompozisyonu, maç forması ve antrenman sahnesi. |
| Bannerlar | Beyaz stüdyoda bebek koleksiyonu, koyu tünelde kış giyimi ve antrenman, stadyum ışığında maç formaları, retro forma askıları. Masaüstü ve mobil kompozisyonlar. |
| Çift kampanyalar ve yardımcı görseller | Kırmızı sahnede kartal, indirim için spor giyim, ev ürünleri, metalik hediye kartı, seremoni tüneli, stadyum manzarası ve dört kurgusal oyuncu portresi. |

230 ürünün her birinin ayrı katalog çekimi var. Fotoğraflar ürün adı, renk, kesim ve tür bakımından görsel temas paftalarında incelendi. Farklı ürünlerin birincil veya ikinci dosyalarında birebir fotoğraf tekrarı yok. Altı kişiselleştirilebilir formada gerçek arka görünüm, diğer ürünlerde aynı çekimden detay kadrajı kullanıldı. Vitrinde öne çıkarılan üç ürün ayrı yüksek çözünürlüklü çekime sahip. Paftadan ayrılan diğer fotoğrafların kaynak çözünürlüğü paftanın yerleşimine göre değişir.

İlk üretim turunda kota nedeniyle tamamlanamayan 16 erkek ve kadın tişörtü ve antrenman altı, ikinci turda ayrı çekimlerle tamamlandı. Katalogda görseli eksik ürün kalmadı.

## Tarayıcı doğrulaması

- Chrome’da 1440 px’de yeni projede 404 ayrı adres açıldı. Bunların içinde 148 kategori ve alt kategori adresi ile 230 ürün detayı vardı. Açılan ürün detaylarında ana görsel dosyası tarayıcıda çözüldü ve ilgili katalog kaydıyla eşleşti.
- 390, 768 ve 1920 px’de her genişlikte 43 sayfa ve ana menülerin açılışı denendi. 1440 px’de eski projede 169 rota açıldı. Eski yerel katalogdaki Bebek Aksesuar, Atkı ve Bere Seti ile Ev ve Yaşam boştu. Yeni listedeki bağlantılar ürünle açıldı.
- 1440 px’de iki projenin panel alanı 1430 px genişliğindeydi. Yeni Futbol paneli 262 px, diğer beş panel 410 px yüksekliğinde. Erkek ve Kadın dört, Çocuk altı, Bebek üç, Aksesuar dört bağlantı sütunu kullanır. Menü görselleri ve ana sayfadaki bannerlar ekran görüntülerinde ayrıca karşılaştırıldı.
- Ana sayfa, kategori ürün kartları, arama, ürün galerisi, sepet, hesap, hediye kartı, mağaza rehberi, destek, bilgi sayfaları, kampanya ve seremoni sayfaları açıldı. Bebek kampanyası hem 1440 hem 390 px’de kendi görseliyle görüntülendi.
- 230 ön fotoğraf WebP çıktısında 478–1145 px genişliğindedir. Örnek ürünlerin kaynak paftaları 2×2, 3×2 ve 4×2 kompozisyonlara ayrıldı. Eski görsel klasörüyle dosya özeti karşılaştırmasında eşleşme bulunmadı.

## Son kontroller

Sekiz otomatik test, TypeScript denetimi, Firebase emülatör izolasyon testi ve Chrome alışveriş senaryosu geçti. Chrome testi çocuk formasının ön ve arka baskı görselini, isim ve numarayı, hesap girişini ve sipariş akışını doğruladı. Nuxt üretim derlemesi ve statik üretim tamamlandı. Çıktıda kataloglu ana sayfa, yedi bilgi sayfası ve 230 ön fotoğraf bulundu. Derleme StoreMap JSON içe aktarma biçimi ve Nitro önbellek bağımlılığı hakkında uyarı verdi.
