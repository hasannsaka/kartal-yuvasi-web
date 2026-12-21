# Yapay zekâ kullanım günlüğü

Araç Codex. Aşağıdaki istemler işin aşamalarını özetler. Git geçmişi, mevcut çalışma kopyasını yeni depoya aktaran ve tamamlayan bu oturumda oluşturuldu.

| İş | İstem veya karar | Çıktı değerlendirmesi ve düzeltme |
|---|---|---|
| 1 | Mevcut projeyi `web yeni` içinde yeniden kur | Nuxt geçişi temel alındı. Oluşturulmuş paketler ve yerel Git bağlantısı kopyaya alınmadı. |
| 2 | PDF'deki sayısal ölçütleri çıkar | Yedi sayfa metin ve sayfa görüntüsüyle kontrol edildi. Katman, veri ve teslim ölçütleri kaydedildi. |
| 3 | İşi planla ve Git geçmişini anlamlı böl | Aktarım, veri sözleşmeleri, bileşenler, sayfalar, doğrulama ve belgeler ayrı değişiklikler olarak düzenlendi. |
| 4 | Strict TypeScript hatalarını gider | Eksik prop, olay, DOM ref ve ürün modelleri tiplendi. Daraltma gereken yerlerde koşullu erişim eklendi. |
| 5 | Eski katalog ve referansları örnek veriye bağla | Kullanımda olan Express uçları ve tarayıcıdaki yerel JSON verileri kontrol edildi. Kırık banner ve marka görsel yolları düzeltildi. |
| 6 | Katalog filtresi ve aramasını uçtan uca test et | İki liste ucunda fiyat, sıralama ve sayfalama doğrulandı. API hataları sayısal durum kodu ve sabit gövde biçiminde test edildi. |
| 7 | Eski alışveriş davranışını koru | Tarayıcıda beden, fiyat, sepet, adres, ödeme ve sipariş onayı denendi. Sepet hesapları ayrıca birim testine alındı. |
| 8 | SSR hatasını teşhis et | Banner şablonunda otomatik açılan bir ref'e `.value` ile ikinci kez erişiliyordu. Şablon ve aktif slayt odağı düzeltildi. |
| 9 | Nuxt rotalarını ve hata durumunu doğrula | Bilinmeyen kategori adresi 200 döndürüyordu. Rota doğrulaması eklendi ve tarayıcı testinde 404 bekleniyor. |
| 10 | Hızlı önizleme ve bildirimi bağla | Ürün listesi, önizleme durumunu değiştirebiliyor. Uygulama kökü önizleme penceresini ve toast'ı gösteriyor. |
| 11 | En küçük bileşenleri ayır | On atom mevcut formlarda, yorumlarda ve hata durumlarında kullanıldı. Molecule'ler için store ve API bağımlılıkları kontrol edildi. |
| 12 | Firebase için örnek hesap hazırla | Emülatöre özel seed komutu kullanıcı, adres ve sipariş üretir. Test bilgileri .invalid adresli örnek hesaba aittir. |
| 13 | Üç farklı ekran boyutunda ana akışı dene | 390, 768 ve 1440 pikselde ana görünüm, mobil menü, arama, ürün, sepet, ödeme ve sipariş onayı tarayıcı testiyle kontrol edildi. |
| 14 | Firebase kurallarını yerel ortamda doğrula | Kaynak projeyle çakışan portlar ayrıldı. Örnek veri komutu tekrar çalıştırıldı. İkinci hesabın başka kullanıcıya ait siparişi okuması ve sepeti değiştirmesi Firestore kurallarıyla engellendi. |
| 15 | Kısa rapor ve demo hazırla | Bir sayfalık PDF görsel olarak kontrol edildi. Ekran kaydı kaynak yerel proje ile yeni Nuxt sürümünü karşılaştırıyor ve simüle sipariş akışını gösteriyor. |


## Siyah-beyaz vitrin düzenlemesi

- Codex ve Chrome DevTools ile eski ve yeni projede dört genişlikte gerçek DOM ölçümleri alındı. Başlık ve galerinin ölçüleri eşlendi, kare ödeme logosu ve liste kartlarına eklenen düğme yüksekliği düzeltildi.
- ImageGen ile bağımsız kampanya ve ürün fotoğrafları oluşturuldu. Farklı ürün türlerinin aynı fotoğrafı kullanması katalog eşleme testiyle önlendi.
- Codex ve npm testleriyle Express çalışırken SSR ana sayfa ve tarayıcı katalog erişimi doğrulandı. Filmdeki önceki görünüm ile güncel arayüzün farkı gereksinim dosyasına yazıldı.

## Katalog ve menü denetimi

- Eski proje görselleri ve canlı mağazanın açık menüleri yerleşim ve kategori referansı olarak incelendi. Ürün fotoğrafları ve kampanya görselleri yerleşik ImageGen ile üretildi, ürün kodlarıyla eşleştirildi ve görsel paftalarda gözden geçirildi.
- İlk turdaki üretim kotası nedeniyle eksik kalan 16 model, ikinci turda tamamlandı. Dosya özeti denetimi, bir görselin farklı ürün modellerine atanmasını yakalar.
- Express kataloğu, statik arama ve sepet indekslerinin görsel eşleşmesi denetlendi. Eski ürün adreslerinin tür, hedef kitle ve renk eşleşmeleri ve güvenli kategori yönlendirmeleri gözden geçirildi.

## Son teslim denetimi

| Araç | İstem | Çıktının denetimi ve düzeltme |
|---|---|---|
| pypdf, PyMuPDF ve Codex | Ödev belgesinin tamamını oku ve her maddeyi kaynak kodla karşılaştır | Yedi sayfanın metni ve renderı incelendi. Rubriğe, sayısal asgarilere ve zorunlu pencere listesine ayrı kanıt satırları açıldı. |
| Chrome DevTools ve ImageGen | Mega menüdeki dikdörtgenleri şeffaf ürün görselleriyle değiştir | Önceki ve yeni menüler Chrome’da açıldı. Yedi kesimin alpha kanalı, kategori içeriği ve yerleşimi kontrol edildi. Eski opak dosyaların kullanım yolları kaldırıldı. |
| Express, Chrome ve ImageGen | 148 katalog adresindeki gerçek ürünleri ölç. Ana gruplara farklı modeller ekle | Önceki sürümdeki tek ürünlü gruplar saptandı. 31 ayrı çekim ürün türüyle eşleştirildi. Çocuk spor ayakkabısındaki boy etiketleri ayakkabı numarasına çevrildi. |
| TypeScript AST, Vue SFC ayrıştırıcısı ve Codex | Katmanları ve açık `any` kullanımını kaynak üzerinden denetle | Bilgi sayfası menüsünün veri seçimi organism'e, bileşen seçenekleri prop'lara taşındı. Atom, molecule ve organism bağımlılık yönleri yeniden tarandı. |
| npm, Node 24 ve Firebase emülatörleri | Temiz kurulum, bağımlılık ve kullanıcı izolasyonu kontrollerini tekrarla | İlk kurulum Windows'ta çalışan emülatörün tuttuğu dosyaya takıldı. Projeye ait süreçler kapatıldı. Firebase SDK güncellendi ve Node 24 ile yeniden temiz kurulum yapıldı. |

## Canlı Firebase ve son teknik teslim kontrolü

| Araç | İstem | Çıktının denetimi ve düzeltme |
|---|---|---|
| Firebase Console, Firebase SDK ve Codex | Spark projesini canlı Firebase’e bağla ve Analytics’i kapalı tut | Mevcut Analytics bağlantısı kaldırıldı ve Console’da etkinleştirme seçeneği görüldü. E-posta/şifre sağlayıcısı açık. Firestore kilitli modda oluşturuldu, yerel sahiplik kuralları yayımlandı. Ayarlar yalnızca yerel ortam dosyasına yazıldı. |
| Firebase SDK ve Chrome CDP | Kendi hesabına erişimi ve hesaplar arası yalıtımı doğrula | İkinci hesabın özel kayıt okuma/yazma denemeleri reddedildi. Örnek sipariş canlı veritabanından okundu. Tarayıcıda sepet ve favoriler yeniden girişten sonra geri geldi. Canlı ve emülatör komutları birbirinden ayrı denendi. |
| pypdf, PyMuPDF ve TypeScript AST | PDF’nin zorunlu başlıklarını güncel kaynakla yeniden eşleştir | Yedi sayfa okundu. Kaynak sayımları 28 sayfa, 15 Express ucu ve 30 merkezi tipi doğruladı. Önceki kontrol listesindeki canlı Firebase ve commit durumu güncellendi. Hedef sitenin tüm güncel ekranları kontrol edilmiş gibi işaretlenmedi. |
| Git, npm ve Chrome CDP | Temiz teslim kurulumunu ve Git gizliliğini doğrula | Erişilebilir geçmişte 1.075 blob tarandı ve yerel canlı değerler bulunmadı. Git arşivinden çıkarılan ayrı kopyada kurulum, test ve Nuxt kontrolleri çalıştırıldı. npm üretim denetimindeki bildirimler ve teslim için henüz doğrulanmamış maddeler kontrol listesine işlendi. |

## İletişim ve güncel video

| Araç | İstem | Çıktının denetimi ve düzeltme |
|---|---|---|
| Chrome CDP, Vue ve Codex | Mağaza ve Seremoni iletişim sayfalarını ayır | İki canlı sayfada düzen incelendi. Ayrı Seremoni rotası ve ortak yerel doğrulama bileşeni eklendi. 390 ve 1440 px’de geçersiz ve geçerli form örnekleri çalıştırıldı. |
| Chrome CDP, FFmpeg ve Codex | Canlı vitrinle yerel Nuxt projesinin yedi dakikalık demosunu hazırla | Önceki kayıt depo dışında yedeklendi. 31 çekim gerçek tarayıcı oturumundan alındı. Firebase parolası görüntü dışında kaldı. MP4 ve zaman kodlu anlatım birlikte hazırlandı. |

## Son GitHub teslim kontrolü

İstem, PDF gereksinimlerini son kez doğrulamayı ve güncel teslimi GitHub’a göndermeyi istedi. Codex yedi sayfayı kaynak envanteriyle karşılaştırdı. GitHub klonunda temiz kurulum, sekiz test, typecheck, generate, build, Chrome alışveriş senaryosu ve canlı Firebase testi geçti. Chrome’da geciktirilen arama, HTTP 503 ve boş sonuç ayrı ayrı sınandı. Kontrol listesi bu kanıtlarla güncellendi. Hedef sitenin tüm ekranları için görsel eşdeğerlik ve öğretim üyesi erişimi doğrulanamadı.

## Kapsam ve ana sayfa durumları

Codex, görünür mağaza bağlantılarını, giriş penceresini ve boş mini sepeti inceleyip yerel karşılıkları dokümana işledi. Ana sayfanın ürün ve banner isteklerinde bekleme, boş sonuç ve hata ayrıldı. İlk HTTP denetimi, eski bir adresin beklenen yönlendirmeyi döndürmediğini gösterdi. Hesap ve servis adresleri Nuxt rota kurallarına alındı ve hedefleri yerel üretim sunucusunda sınandı. Chrome’da boş ve hatalı API yanıtlarıyla ana sayfa davranışı, Firebase emülatöründe geçici bir hesapla şifre değişimi kontrol edildi. GitHub teslim adresi yerel `origin` ve kimlik doğrulanmış `git ls-remote` sonucu ile eşleştirildi.

## İade, kupon, mesaj ve hediye kartı

İstem, PDF denetiminde örnek ekran olarak kalan dört akışı tamamlamayı ve temiz kurulumdan sipariş onayına kadar sınamayı istedi. Codex, iade ve destek mesajı verilerini hesap alt koleksiyonlarına bağladı. Örnek kuponu fiyat hesabına ve siparişe, hediye kartı teslimatını sepet ve ödeme adımlarına ekledi. Firestore emülatöründe hesap sahipliği, dijital sipariş ve iade kuralları sınandı. Chrome testinde kupon düğmesi seçicisi hesap menüsündeki çıkış düğmesine de eşleştiği için seçici kupon kartına daraltıldı.

## Katalog fiyatları ve sipariş toplamı

Kullanıcı, KA-0001 için görünen negatif oranın kaynağını bulmayı, 261 ürünü taramayı ve kuponlu siparişi doğrulamayı istedi. Codex, KA-0001 ve KA-0005 için güncel fiyatın altında kalan eski fiyatları Express verisi, vitrin kopyaları ve arama dizininde buldu. Fiyat geçmişini doğrulayan bir kaynak bulunmadığı için iki eski fiyat kaldırıldı. Ortak indirim hesabı liste, önizleme, detay ve indirim uçlarına bağlandı.

Forma tasarımcısının ve sepet kampanyasının katalog dışındaki eski sabit fiyatlara dayandığı da görüldü. Tasarımcı katalog fiyatını, kampanya ürünün baskı öncesi tutarını kullanır. Bilinen eski forma fiyatları, ürünle eşleşen sepet satırı yeniden açıldığında güncellenir. Kupon, kampanya sonrası uygun ürün tutarına uygulanır. Regresyon testlerine negatif, sıfır ve geçersiz fiyatlar ile adet, baskı, hediye kartı, paket ve kargo hesapları eklendi.

## Sözlü anlatım videosu (v3)

Hasan Saka'nın isteğiyle Codex, yalnızca Ses8 kaydını yerel olarak zaman kodlarına ayırdı. Tekrarları ve uzun sessizlikleri kısalttı. Konuşma hızı değişmedi ve yapay ses kullanılmadı.

Çekimde `edeb6d4` sürümü yerel Firebase emülatörleriyle çalıştırıldı. Chrome'da örnek alışveriş ve hesap işlemleri için fare hareketleri, tıklamalar, kaydırma ve karakter girişi otomatikleştirildi. Kayıtta Windows'un standart ok imleci, tarayıcıya gönderilen fare konumlarına göre gösterildi. VS Code dosyaları komut satırından açıldı. Ekran kayıtları konuşma zamanlarına göre kesildi. Bu gösterim otomasyonla hazırlanmıştır. Canlı sipariş veya ödeme yapılmadı.

Bu çekim için yeniden çalıştırılan `npm test` sonucunda 14 test geçti, hata sayısı 0 oldu. TypeScript, build ve generate sonuçları önceki teknik denetime aittir.

## Son teslim denetimi

İstem, iki videoyu ve alışveriş akışlarını koruyarak sayfa başlıklarını, kullanım koşullarını, güncelliğini yitiren metinleri ve teslim belgelerini düzeltmekti. Codex, sayfa bazında tanımlanan başlıkların sabit Nuxt şablonu yüzünden HTML’e yansımadığını doğruladı. Şablon düzeltildi, hareket azaltma tercihine uyan bir giriş efekti eklendi ve bilgi metinleri form alanlarıyla karşılaştırıldı.

14 test, typecheck, build, generate ve Chrome konuk senaryoları geçti. Üretilen 10 HTML başlığı ve 8 yerel sunucu yanıtı kontrol edildi. Sözlü anlatımdaki 96 commit bilgisi çekim sürümüne aittir. İki video da korundu. Bu turda elle yapılan ayrı bir kod düzeltmesi bildirilmedi.
