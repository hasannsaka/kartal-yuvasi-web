# Kategori ve marka sayımı

Toplamlar çalışan yerel Express verisiyle hesaplandı ve Nuxt’un ilk HTML yanıtındaki toplam ile görünen kartlara karşı doğrulandı. Her satır kendi filtresiz adresinin benzersiz ürünlerini sayar. Bir ürün birden fazla ilgili bölümde görünebilir.

261 ürün detayının ilk HTML’inde doğru birincil ve alternatif fotoğraf ile Open Graph görseli doğrulandı.

**148 adres, 0 boş adres, 34 tek ürünlü adres.** Tek ürünlü adresler sınırlı çeşit anlamına gelir. PDF her alt kategori için bir alt sınır tanımlamaz.

| Katalog adresi | 70 commit’lik sürüm | Son toplam | İlk sayfada |
|---|---:|---:|---:|
| `/futbol` | 49 | 52 | 12 |
| `/futbol/mac-urunleri` | 38 | 40 | 12 |
| `/futbol/mac-urunleri/forma` | 37 | 38 | 12 |
| `/futbol/kamp-antrenman` | 11 | 12 | 12 |
| `/futbol/kamp-antrenman/sweatshirt` | 1 | 2 | 2 |
| `/futbol/kamp-antrenman/tek-alt` | 10 | 10 | 10 |
| `/erkek` | 86 | 90 | 12 |
| `/erkek/mac-urunleri` | 15 | 16 | 12 |
| `/erkek/mac-urunleri/forma` | 13 | 13 | 12 |
| `/erkek/mac-urunleri/konc` | 1 | 1 | 1 |
| `/erkek/mac-urunleri/sort` | 1 | 2 | 2 |
| `/erkek/giyim` | 40 | 44 | 12 |
| `/erkek/giyim/t-shirt` | 10 | 10 | 10 |
| `/erkek/giyim/sweatshirt` | 1 | 2 | 2 |
| `/erkek/giyim/mont-ceket` | 10 | 10 | 10 |
| `/erkek/giyim/yagmurluk` | 1 | 2 | 2 |
| `/erkek/giyim/atlet` | 1 | 2 | 2 |
| `/erkek/giyim/tek-alt` | 10 | 10 | 10 |
| `/erkek/giyim/sort` | 1 | 2 | 2 |
| `/erkek/giyim/deniz-sortu` | 1 | 1 | 1 |
| `/erkek/giyim/basketbol` | 1 | 1 | 1 |
| `/erkek/giyim/kazak` | 1 | 1 | 1 |
| `/erkek/giyim/polo-t-shirt` | 1 | 1 | 1 |
| `/erkek/giyim/gomlek` | 1 | 1 | 1 |
| `/erkek/giyim/corap` | 1 | 1 | 1 |
| `/erkek/aksesuar` | 32 | 32 | 12 |
| `/erkek/aksesuar/atki` | 10 | 10 | 10 |
| `/erkek/aksesuar/sapka` | 10 | 10 | 10 |
| `/erkek/aksesuar/bere` | 10 | 10 | 10 |
| `/erkek/aksesuar/kol-saati` | 1 | 1 | 1 |
| `/erkek/aksesuar/kravat` | 1 | 1 | 1 |
| `/erkek/one-cikanlar` | 17 | 18 | 12 |
| `/erkek/yeni-urunler` | 27 | 31 | 12 |
| `/erkek/hediyelik-esya` | 32 | 32 | 12 |
| `/erkek/indirimli` | 22 | 22 | 12 |
| `/kadin` | 44 | 48 | 12 |
| `/kadin/mac-urunleri` | 1 | 2 | 2 |
| `/kadin/mac-urunleri/forma` | 1 | 2 | 2 |
| `/kadin/giyim` | 23 | 26 | 12 |
| `/kadin/giyim/t-shirt` | 10 | 10 | 10 |
| `/kadin/giyim/sweatshirt` | 10 | 10 | 10 |
| `/kadin/giyim/mont-ceket` | 1 | 2 | 2 |
| `/kadin/giyim/tek-alt` | 1 | 2 | 2 |
| `/kadin/giyim/sort` | 1 | 2 | 2 |
| `/kadin/aksesuar` | 20 | 20 | 12 |
| `/kadin/aksesuar/atki` | 10 | 10 | 10 |
| `/kadin/aksesuar/bere` | 10 | 10 | 10 |
| `/kadin/one-cikanlar` | 11 | 13 | 12 |
| `/kadin/yeni-urunler` | 11 | 15 | 12 |
| `/kadin/hediyelik-esya` | 20 | 20 | 12 |
| `/kadin/indirimli` | 13 | 13 | 12 |
| `/cocuk` | 46 | 51 | 12 |
| `/cocuk/mac-urunleri` | 8 | 8 | 8 |
| `/cocuk/mac-urunleri/forma` | 3 | 3 | 3 |
| `/cocuk/mac-urunleri/sort` | 5 | 5 | 5 |
| `/cocuk/kamp-antrenman` | 12 | 14 | 12 |
| `/cocuk/kamp-antrenman/t-shirt` | 1 | 2 | 2 |
| `/cocuk/kamp-antrenman/tek-alt` | 1 | 2 | 2 |
| `/cocuk/kamp-antrenman/sweatshirt` | 10 | 10 | 10 |
| `/cocuk/giyim` | 27 | 31 | 12 |
| `/cocuk/giyim/deniz-sortu` | 1 | 1 | 1 |
| `/cocuk/giyim/terlik` | 1 | 1 | 1 |
| `/cocuk/giyim/t-shirt` | 1 | 2 | 2 |
| `/cocuk/giyim/sweatshirt` | 10 | 10 | 10 |
| `/cocuk/giyim/esofman-takimi` | 1 | 2 | 2 |
| `/cocuk/giyim/tek-alt` | 1 | 2 | 2 |
| `/cocuk/giyim/sort` | 10 | 10 | 10 |
| `/cocuk/giyim/ayakkabi` | 1 | 2 | 2 |
| `/cocuk/giyim/polo-t-shirt` | 1 | 1 | 1 |
| `/cocuk/aksesuar` | 5 | 5 | 5 |
| `/cocuk/aksesuar/atki-bere-seti` | 1 | 1 | 1 |
| `/cocuk/aksesuar/sapka` | 1 | 1 | 1 |
| `/cocuk/aksesuar/bere` | 1 | 1 | 1 |
| `/cocuk/aksesuar/eldiven` | 1 | 1 | 1 |
| `/cocuk/aksesuar/bileklik` | 1 | 1 | 1 |
| `/cocuk/kirtasiye` | 11 | 12 | 12 |
| `/cocuk/kirtasiye/canta` | 10 | 10 | 10 |
| `/cocuk/kirtasiye/matara` | 1 | 2 | 2 |
| `/cocuk/one-cikanlar` | 9 | 10 | 10 |
| `/cocuk/yeni-urunler` | 21 | 26 | 12 |
| `/cocuk/hediyelik-esya` | 16 | 17 | 12 |
| `/cocuk/indirimli` | 22 | 22 | 12 |
| `/bebek` | 20 | 28 | 12 |
| `/bebek/giyim` | 20 | 28 | 12 |
| `/bebek/giyim/t-shirt` | 1 | 2 | 2 |
| `/bebek/giyim/bebek-body` | 10 | 10 | 10 |
| `/bebek/giyim/hastane-cikisi` | 1 | 2 | 2 |
| `/bebek/giyim/sort` | 1 | 2 | 2 |
| `/bebek/giyim/body-set` | 1 | 2 | 2 |
| `/bebek/giyim/elbise` | 1 | 2 | 2 |
| `/bebek/giyim/tek-alt` | 1 | 1 | 1 |
| `/bebek/giyim/bebek-takimi` | 1 | 1 | 1 |
| `/bebek/giyim/ikili-takim` | 1 | 2 | 2 |
| `/bebek/giyim/tulum` | 1 | 2 | 2 |
| `/bebek/giyim/bebek-mama-onlugu` | 1 | 2 | 2 |
| `/bebek/aksesuar` | 1 | 2 | 2 |
| `/bebek/one-cikanlar` | 4 | 6 | 6 |
| `/bebek/yeni-urunler` | 12 | 20 | 12 |
| `/bebek/hediyelik-esya` | 15 | 19 | 12 |
| `/bebek/indirimli` | 2 | 2 | 2 |
| `/aksesuar` | 63 | 73 | 12 |
| `/aksesuar/aksesuar` | 53 | 58 | 12 |
| `/aksesuar/aksesuar/atki-bere-seti` | 1 | 2 | 2 |
| `/aksesuar/aksesuar/bileklik` | 1 | 1 | 1 |
| `/aksesuar/aksesuar/canta` | 11 | 12 | 12 |
| `/aksesuar/aksesuar/mug` | 1 | 2 | 2 |
| `/aksesuar/aksesuar/cuzdan` | 1 | 1 | 1 |
| `/aksesuar/aksesuar/rozet` | 1 | 1 | 1 |
| `/aksesuar/aksesuar/aksesuar-anahtarlik` | 1 | 2 | 2 |
| `/aksesuar/aksesuar/telefon-kiliflari` | 1 | 1 | 1 |
| `/aksesuar/aksesuar/bayrak-flama` | 1 | 1 | 1 |
| `/aksesuar/aksesuar/cakmak` | 1 | 1 | 1 |
| `/aksesuar/aksesuar/atki` | 10 | 10 | 10 |
| `/aksesuar/aksesuar/bere` | 10 | 10 | 10 |
| `/aksesuar/aksesuar/termos` | 1 | 2 | 2 |
| `/aksesuar/aksesuar/forma-armasi` | 1 | 1 | 1 |
| `/aksesuar/aksesuar/kolye` | 1 | 1 | 1 |
| `/aksesuar/aksesuar/aksesuar-rozet` | 1 | 1 | 1 |
| `/aksesuar/ev-tekstili` | 5 | 8 | 8 |
| `/aksesuar/ev-tekstili/havlu` | 1 | 2 | 2 |
| `/aksesuar/ev-tekstili/uyku-seti` | 1 | 2 | 2 |
| `/aksesuar/ev-tekstili/nevresim-takimi` | 1 | 2 | 2 |
| `/aksesuar/ev-tekstili/bornoz` | 1 | 1 | 1 |
| `/aksesuar/ev-tekstili/ev-yasam` | 1 | 1 | 1 |
| `/aksesuar/hobi-oyuncak` | 5 | 7 | 7 |
| `/aksesuar/hobi-oyuncak/hobi` | 1 | 1 | 1 |
| `/aksesuar/hobi-oyuncak/tavla` | 1 | 1 | 1 |
| `/aksesuar/hobi-oyuncak/puzzle` | 1 | 2 | 2 |
| `/aksesuar/hobi-oyuncak/top` | 1 | 2 | 2 |
| `/aksesuar/hobi-oyuncak/taraftar-karti` | 1 | 1 | 1 |
| `/aksesuar/one-cikanlar` | 12 | 14 | 12 |
| `/aksesuar/yeni-urunler` | 29 | 39 | 12 |
| `/aksesuar/hediyelik-esya` | 63 | 73 | 12 |
| `/aksesuar/indirimli` | 15 | 15 | 12 |
| `/indirim` | 52 | 52 | 12 |
| `/yeni-yil-hediye-onerileri-55` | 47 | 55 | 12 |
| `/sonbahar-kis` | 55 | 58 | 12 |
| `/retro-koleksiyon` | 24 | 24 | 12 |
| `/reflect-studio` | 33 | 36 | 12 |
| `/karaca-koleksiyonu` | 7 | 12 | 12 |
| `/unisex` | 70 | 70 | 12 |
| `/unisex/aksesuar` | 20 | 20 | 12 |
| `/unisex/aksesuar/atki` | 10 | 10 | 10 |
| `/bez-poset` | 1 | 2 | 2 |
| `/erkek-antrenman-tek-alt` | 10 | 10 | 10 |
| `/erkek-antrenman-sweatshirt` | 1 | 2 | 2 |
| `/imzali-forma` | 1 | 1 | 1 |
| `/umbro` | 37 | 40 | 12 |

## Markalar

Her marka için JSON, Express marka listesi, filtreli ürün uçları, sayfalama ve artan fiyat sırası aynı ürün kümesiyle doğrulandı.

| Marka | 70 commit’lik sürüm | Son toplam |
|---|---:|---:|
| Kıyı Spor | 21 | 21 |
| Çamlık | 21 | 21 |
| Saha 12 | 21 | 21 |
| Duru Dokuma | 21 | 21 |
| Kuzey Parkur | 21 | 21 |
| Eşik | 21 | 21 |
| Ada Atletik | 20 | 20 |
| Gün Işığı | 20 | 20 |
| Kartal Atölye | 64 | 95 |
| **Toplam** | **230** | **261** |
