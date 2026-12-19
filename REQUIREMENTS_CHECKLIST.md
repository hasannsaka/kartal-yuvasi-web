# Gereksinim kontrolü

| Ölçüt | Projedeki karşılığı |
|---|---|
| En az 15 dosya rotası ve 4 layout | 28 rota dosyası ve 4 Nuxt layout |
| En az 15 atom, 12 molecule, 8 organism | 15 atom, 26 molecule, 35 organism |
| En az 5 store, 6 composable | 7 Pinia store, 8 composable |
| En az 3 middleware, 4 dinamik veya iç içe rota | Kimlik, misafir, sepet ve eski adres korumaları. Ürün, kategori, marka, bilgi ve sipariş detay rotaları. |
| SSR 6, SSG 4, CSR 2 | Nuxt rota ayarları ve README tablosu |
| Strict TypeScript ve merkezi tipler | `tsconfig.json`, `types/commerce.ts`, `npm run typecheck` |
| Express uçları, CORS ve liste parametreleri | 15 uç. Ürün, kategori, marka ve arama listelerinde filtre, sıralama ve sayfalama. |
| 100+ ürün, 10+ kategori, 8+ marka | 261 ürün, 18 Express kategorisi, 148 kategori adresi ve 9 marka. [Adres ve marka sayımı](docs/KATALOG-TESLIM-SAYIMI.md). |
| Firebase Auth, Firestore ve kullanıcı izolasyonu | İstemci eklentisi, `firestore.rules` ve örnek kullanıcı, adres, sipariş komutu |
| Alışveriş, hesap ve yardımcı pencereler | Sepet, adres, kargo, ödeme, sipariş, hesap, mobil menü, filtre, hızlı önizleme, giriş, toast |
| Dört form doğrulaması | Giriş, kayıt, şifre sıfırlama, adres ve ödeme adımlarında istemci kontrolü |
| Mobil, tablet, masaüstü | 390, 768, 1440 ve 1920 px Chrome karşılaştırması. [Ölçümler](docs/GORSEL-KARSILASTIRMA.md). |
| Örnek ortam ve kurulum | `.env.example`, `npm ci`, `npm run api`, `npm run dev` |
| Anlamlı commit geçmişi | Teslim denetimi 70 commit’lik yerel geçmiş korunarak yapıldı. |
| Kısa rapor ve demo | Güncel bir sayfalık rapor ve 3 dakika 31 saniyelik karşılaştırmalı demo. [Teslim dosyaları](README.md). |
| Yapay zekâ şeffaflığı | `AGENTS.md`, `AI-LOG.md`, `PROJECT_PROGRESS.md` |
| Öğretim üyesi onayı, uzaktan erişim, savunma | Kullanıcı tarafından doğrulanacak |


Canlı Firebase bağlantısı, hedef mağazanın tüm güncel ekranlarının envanteri ve öğretim üyesinin onayı bu yerel doğrulama kapsamında doğrulanmadı.

Ölçüt başına ayrıntılı puan, çalışan ekranlar ve kalan sınırlar [teslim öz değerlendirmesinde](docs/TESLIM-OZ-DEGERLENDIRME.md) yer alır.
