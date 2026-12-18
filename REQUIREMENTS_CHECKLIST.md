# Gereksinim kontrolü

| Ölçüt | Projedeki karşılığı |
|---|---|
| En az 15 dosya rotası ve 4 layout | 28 rota dosyası ve 4 Nuxt layout |
| En az 15 atom, 12 molecule, 8 organism | 15 atom ve gereken sayının üzerinde molecule ile organism |
| En az 5 store, 6 composable | 7 Pinia store, 8 composable |
| En az 3 middleware, 4 dinamik veya iç içe rota | Kimlik, misafir, sepet ve eski adres korumaları. Ürün, kategori, marka, bilgi ve sipariş detay rotaları. |
| SSR 6, SSG 4, CSR 2 | Nuxt rota ayarları ve README tablosu |
| Strict TypeScript ve merkezi tipler | `tsconfig.json`, `types/commerce.ts`, `npm run typecheck` |
| Express uçları, CORS ve liste parametreleri | 15 uç. Ürün, kategori, marka ve arama listelerinde filtre, sıralama ve sayfalama. |
| 100+ ürün, 10+ kategori, 8+ marka | Express JSON dosyaları ve API testleri |
| Firebase Auth, Firestore ve kullanıcı izolasyonu | İstemci eklentisi, `firestore.rules` ve örnek kullanıcı, adres, sipariş komutu |
| Alışveriş, hesap ve yardımcı pencereler | Sepet, adres, kargo, ödeme, sipariş, hesap, mobil menü, filtre, hızlı önizleme, giriş, toast |
| Dört form doğrulaması | Giriş, kayıt, şifre sıfırlama, adres ve ödeme adımlarında istemci kontrolü |
| Mobil, tablet, masaüstü | 390, 768 ve 1440 piksel tarayıcı kontrolü |
| Örnek ortam ve kurulum | `.env.example`, `npm ci`, `npm run api`, `npm run dev` |
| Anlamlı commit geçmişi | Yeni Git deposunda 62 anlamlı commit. Aktarım, uygulama, test ve teslim belgeleri işlevlerine göre kaydedildi. |
| Kısa rapor ve demo | Bir sayfalık rapor ve 3 dakika 12 saniyelik ekran kaydı. Karşılaştırma önceki yerel proje ile yapıldı. |
| Yapay zekâ şeffaflığı | `AGENTS.md`, `AI-LOG.md`, `PROJECT_PROGRESS.md` |
| Öğretim üyesi onayı, uzaktan erişim, savunma | Kullanıcı tarafından doğrulanacak |
