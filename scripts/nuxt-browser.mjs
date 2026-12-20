import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { openChrome, evaluate, until } from './chrome-harness.mjs'

const base = process.env.KARTAL_URL ?? 'http://127.0.0.1:3000'
const browser = await openChrome()
const issues = []
const captureDirectory = process.env.KARTAL_CAPTURE_DIR
const homeShirt = '.product-card[href="/urunler/erkek-ic-saha-forma-ka-0001"]'
browser.on(({ method, params }) => {
  if (method === 'Runtime.exceptionThrown') issues.push(params.exceptionDetails.exception?.description ?? params.exceptionDetails.text)
  if (method === 'Runtime.consoleAPICalled') {
    const message = params.args.map(arg => arg.value ?? arg.description).join(' ')
    if (params.type === 'error' || /hydrat|duplicat|unhandled/i.test(message)) issues.push(message)
  }
  if (method === 'Network.responseReceived' && params.response.status >= 400 &&
      /\.(webp|png|svg|jpe?g|woff2)(\?|$)/.test(params.response.url)) issues.push(params.response.url)
})

async function find(selector) {
  await until(browser, '!!document.querySelector(' + JSON.stringify(selector) + ')', 15000)
}
async function go(path, selector) {
  await browser.call('Page.navigate', { url: base + path })
  await until(browser, 'location.pathname === ' + JSON.stringify(new URL(path, base).pathname))
  await find(selector)
  await until(browser, '!!document.querySelector("#__nuxt")?.__vue_app__')
}
async function click(selector) {
  const query = JSON.stringify(selector)
  await find(selector)
  await evaluate(browser, 'document.querySelector(' + query + ').click()')
}
async function submit(selector) {
  await find(selector)
  await evaluate(browser, 'document.querySelector(' + JSON.stringify(selector) + ').requestSubmit()')
}
async function fill(selector, value) {
  await evaluate(browser, '(() => { const el = document.querySelector(' + JSON.stringify(selector) + '); el.value = ' +
    JSON.stringify(value) + '; el.dispatchEvent(new Event("input", { bubbles: true })); el.dispatchEvent(new Event("change", { bubbles: true })); })()')
}
async function text(selector, expected) {
  await until(browser, 'document.querySelector(' + JSON.stringify(selector) + ')?.textContent.includes(' + JSON.stringify(expected) + ')', 15000)
}

async function assertRegularPrice(selector, price) {
  await text(selector + ' .prices > span:last-child', price)
  assert.equal(await evaluate(browser, '!!document.querySelector(' +
    JSON.stringify(selector + ' :is(.old-price,.discount,.sale-price)') + ')'), false, selector)
}

async function capture(name) {
  if (!captureDirectory) return
  await mkdir(captureDirectory, { recursive: true })
  await evaluate(browser, 'document.fonts.ready')
  await evaluate(browser, 'Promise.race([Promise.all([...document.images].filter(img => { const box = img.getBoundingClientRect(); return box.top < innerHeight && box.bottom > 0 && box.width > 0 }).map(img => img.decode().catch(() => {}))), new Promise(resolve => setTimeout(resolve, 1200))])')
  const { data } = await browser.call('Page.captureScreenshot', { format: 'jpeg', quality: 86 })
  await writeFile(join(captureDirectory, name + '.jpg'), Buffer.from(data, 'base64'))
}

async function verifyBrandStrip() {
  await browser.call('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 5, y: 5 })
  const { x, y, width, period, start } = await evaluate(browser, `(() => {
    const strip = document.querySelector(".brands")
    strip.scrollIntoView({ block: "center" })
    const rect = strip.getBoundingClientRect()
    return {
      x: Math.round(rect.left + rect.width / 2),
      y: Math.round(rect.top + rect.height / 2),
      width: strip.clientWidth,
      period: strip.querySelector(".brands-group").getBoundingClientRect().width,
      start: strip.scrollLeft
    }
  })()`)
  assert.ok(period < width, 'Dokuz marka ekrana sığmalı')
  const idle = await evaluate(browser, 'new Promise(resolve => setTimeout(() => resolve(document.querySelector(".brands").scrollLeft), 700))')
  assert.equal(idle, start, 'Marka şeridi sürüklenmeden hareket etmemeli')
  await browser.call('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y })

  await evaluate(browser, `document.querySelector(".brands").scrollLeft = ${2 * period - 30}`)
  await browser.call('Input.dispatchMouseEvent', {
    type: 'mousePressed', x, y, button: 'left', buttons: 1, clickCount: 1
  })
  for (const distance of [20, 40, 60, 80, 100, 120]) {
    await browser.call('Input.dispatchMouseEvent', { type: 'mouseMoved', x: x - distance, y, buttons: 1 })
  }
  await browser.call('Input.dispatchMouseEvent', {
    type: 'mouseReleased', x: x - 120, y, button: 'left', clickCount: 1
  })
  const dragged = await evaluate(browser, 'document.querySelector(".brands").scrollLeft')
  assert.ok(Math.abs(dragged - (period + 90)) < 3, 'Marka şeridi tüm fare hareketini döngü sınırından geçirerek izlemeli')
  assert.equal(await evaluate(browser, 'location.pathname'), '/', 'Sürükleme marka bağlantısını açmamalı')
  await browser.call('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 5, y: 5 })
  const released = await evaluate(browser, 'new Promise(resolve => setTimeout(() => resolve(document.querySelector(".brands").scrollLeft), 700))')
  assert.equal(released, dragged, 'Sürükleme bitince marka şeridi sabit kalmalı')
  await go('/', '.hero-slider')
}

async function verifyHomeCatalogStates() {
  const requests = new Map()
  browser.on(({ method, params }) => {
    if (method === 'Fetch.requestPaused') {
      requests.set(new URL(params.request.url).pathname, params.requestId)
    }
  })

  async function respond(endpoint, code, body) {
    assert.ok(requests.has('/catalog-api/' + endpoint), endpoint + ' isteği bekleniyor')
    await browser.call('Fetch.fulfillRequest', {
      requestId: requests.get('/catalog-api/' + endpoint),
      responseCode: code,
      responseHeaders: [{ name: 'Content-Type', value: 'application/json' }],
      body: Buffer.from(JSON.stringify(body)).toString('base64'),
    })
  }

  for (const code of [200, 422]) {
    await go('/kampanyalar', '.campaign-link')
    requests.clear()
    await browser.call('Fetch.enable', {
      patterns: [{ urlPattern: '*/catalog-api/products?*' }, { urlPattern: '*/catalog-api/banners*' }],
    })
    try {
      await click('.brand-logo')
      await text('[aria-labelledby="newest-products-heading"] [aria-busy="true"]', 'Yeni ürünler yükleniyor')
      await text('[aria-label="Kampanya görselleri"] [aria-busy="true"]', 'Kampanya görselleri yükleniyor')
      await respond('banners', 200, { data: [] })
      await text('[aria-label="Kampanya görselleri"] .empty-state', 'gösterilecek kampanya görseli yok')
      if (code === 200) {
        await respond('products', code, { data: [] })
        await text('[aria-labelledby="newest-products-heading"] .empty-state', 'gösterilecek yeni ürün yok')
      } else {
        await respond('products', code, { message: 'Yerel test' })
        await text('[aria-labelledby="newest-products-heading"] [role="alert"]', 'Yeni ürünler yüklenemedi')
      }
    } finally {
      await browser.call('Fetch.disable')
    }
    if (code !== 200) {
      await click('[aria-labelledby="newest-products-heading"] button')
      await until(browser, '!document.querySelector("#newest-products-heading")')
    }
  }
  console.log('Ana sayfa yükleme, boş sonuç, servis hatası ve yeniden deneme durumları geçti.')
}

try {
  for (const width of [390, 768, 1440, 1920]) {
    await browser.call('Emulation.setDeviceMetricsOverride', { width, height: 920, deviceScaleFactor: 1, mobile: width === 390 })
    await go('/', '.hero-slider')
    assert.ok(await evaluate(browser, 'document.documentElement.scrollWidth <= innerWidth + 2'), 'Yatay taşma: ' + width)
    if (width === 390) {
      await click('button[aria-label="Menü"]')
      await find('button[aria-label="Menü"][aria-expanded="true"]')
      await capture('02-mobil-menu')
      await go('/erkek', '.catalog-products')
      await click('.filter-toggle')
      await find('#catalog-filter-drawer[open]')
      await capture('03-mobil-filtre')
      await click('#catalog-filter-drawer button[aria-label="Pencereyi kapat"]')
    }
  }
  await capture('01-ana-sayfa')
  await verifyBrandStrip()
  await click('.account-trigger')
  await find('#account-panel[open]')
  if (process.env.KARTAL_FIREBASE === 'true') {
    await submit('#account-panel form')
    await text('#account-panel [role="alert"]', 'e-posta')
    await click('#account-panel .account-panel-tabs button:nth-child(2)')
    await find('#account-panel input[autocomplete="name"]')
  }
  await capture('04-giris-penceresi')
  await click('#account-panel .store-dialog-close')
  await click('.cart-trigger button')
  await text('.cart-panel', 'Sepetiniz şu anda boş')
  await click('button[aria-label="Sepet panelini kapat"]')
  await click('.support-trigger')
  await find('#local-support')
  await click('button[aria-label="Desteği kapat"]')

  await go('/erkek', '.catalog-products')
  assert.equal(await evaluate(browser, 'document.querySelectorAll(".product-card--listing").length'), 12)
  await assertRegularPrice('.catalog-products ' + homeShirt, '1.850,00')
  await click('.catalog-more button')
  await until(browser, 'document.querySelectorAll(".product-card--listing").length === 24')
  await click('.sort-buttons button:nth-child(2)')
  await until(browser, 'new URLSearchParams(location.search).get("sort") === "price-asc"')
  await click('.filter-toggle')
  await find('#catalog-brand')
  await fill('#catalog-brand', 'Kartal Atölye')
  await until(browser, 'new URLSearchParams(location.search).get("brand") === "Kartal Atölye"')
  const brandResponse = await fetch(base + '/catalog-api/categories/erkek/products?brand=' + encodeURIComponent('Kartal Atölye') + '&sort=price-asc&limit=100')
  assert.equal(brandResponse.status, 200)
  const brandProducts = await brandResponse.json()
  await text('.result-count', brandProducts.pagination.total + ' ürün')
  const filteredLinks = await evaluate(browser, 'Array.from(document.querySelectorAll(".product-card--listing"), a => a.pathname.split("/").pop())')
  const prices = new Map(brandProducts.data.map(row => [row.slug, row.price]))
  assert.ok(filteredLinks.every(slug => prices.has(slug)))
  const visiblePrices = filteredLinks.map(slug => prices.get(slug))
  assert.deepEqual(visiblePrices, visiblePrices.toSorted((a, b) => a - b))
  await click('.show-filter-results')
  await capture('05-urun-listesi')
  await go('/markalar/kartal-atolye', '.catalog-products')
  await text('h1', 'Kartal Atölye')
  await go('/markalar', '.market-list a[href="/markalar/kartal-atolye"]')
  await click('.market-list a[href="/markalar/kartal-atolye"]')
  await text('h1', 'Kartal Atölye')
  await go('/indirim', '.catalog-page')
  const saleResponse = await fetch(base + '/catalog-api/categories/indirim/products?limit=100')
  assert.equal(saleResponse.status, 200)
  const sale = (await saleResponse.json()).data
  assert.equal(sale.length, 52)
  await text('.result-count', '52 ürün')
  for (const count of [24, 36, 48, 52]) {
    await click('.catalog-more button')
    await until(browser, 'document.querySelectorAll(".catalog-products .product-card").length === ' + count)
  }
  const saleCards = await evaluate(browser, `Array.from(document.querySelectorAll('.catalog-products .product-card'), card => ({
    slug: card.pathname.split('/').pop(),
    oldPrice: card.querySelector('.old-price')?.textContent.trim(),
    current: card.querySelector('.sale-price')?.textContent.trim(),
    discount: card.querySelector('.discount')?.textContent.trim()
  }))`)
  const money = new Intl.NumberFormat('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  assert.deepEqual(new Set(saleCards.map(card => card.slug)), new Set(sale.map(product => product.slug)))
  const offers = new Map(sale.map(product => [product.slug, product]))
  for (const card of saleCards) {
    const offer = offers.get(card.slug)
    assert.ok(offer.oldPrice > offer.price)
    assert.equal(card.oldPrice, money.format(offer.oldPrice) + ' ₺')
    assert.equal(card.current, money.format(offer.price) + ' ₺')
    assert.equal(card.discount, '%' + Math.round((offer.oldPrice - offer.price) / offer.oldPrice * 100) + ' İndirim')
  }
  await go('/urunler/cocuk-ic-saha-forma-ka-0004', '.heading-price')
  await text('.heading-price .old-price', '1.726,00')
  await text('.heading-price .sale-price', '1.450,00')
  await text('.heading-price .discount', '%16')
  await go('/urunler/cocuk-deplasman-forma-ka-0005', '.heading-price')
  await assertRegularPrice('.heading-price', '1.450,00')
  await text('.basket-discount', '1.087,50')
  await go('/kampanyalar', '.campaign-link')
  await go('/satis-noktalarimiz', '.store-directory')
  await go('/', '.hero-slider')
  await assertRegularPrice(homeShirt, '1.850,00')
  await text('.jersey-form .purchase-row strong', '1.850,00')
  await evaluate(browser, 'document.querySelector("#forma-tasarla").scrollIntoView({ block: "center" })')
  await submit('.jersey-form')
  await text('.warning-toast', 'beden')
  await click('.jersey-form input[value="Çocuk"]')
  await until(browser, 'document.querySelector(".jersey-stage > img")?.src.endsWith("ka-0004-print.webp")')
  await click('.jersey-form .custom-tabs button:nth-child(2)')
  await find('.jersey-form input[aria-label="Forma ismi"]')
  await fill('.jersey-form input[aria-label="Forma ismi"]', 'KARTAL')
  await fill('.jersey-form input[aria-label="Forma numarası"]', '10')
  await until(browser, 'document.querySelector(".jersey-stage > img")?.src.endsWith("ka-0004-print-back.webp")')
  await until(browser, 'document.querySelector(".jersey-stage > img")?.naturalWidth > 0')
  await text('.jersey-stage .print-name', 'KARTAL')
  await text('.jersey-stage .print-number', '10')
  await text('.jersey-form .purchase-row strong', '2.100,00')
  await capture('06-forma-baskisi')

  await click('.search-trigger')
  await find('#site-search[open]')
  await fill('#search-query', 'forma')
  await submit('#site-search form')
  await find('.catalog-products a')
  await assertRegularPrice('.catalog-products ' + homeShirt, '1.850,00')
  await capture('07-arama')
  await click('.catalog-products li:has(' + homeShirt + ') .quick-preview-button')
  await find('dialog[open][aria-labelledby="preview-title"]')
  await assertRegularPrice('dialog[open][aria-labelledby="preview-title"]', '1.850,00')
  await capture('08-hizli-onizleme')
  await click('dialog[open] a')
  await find('.detail-add-button:not([disabled])')
  const productPath = await evaluate(browser, 'location.pathname')
  assert.equal(productPath, '/urunler/erkek-ic-saha-forma-ka-0001')
  await assertRegularPrice('.heading-price', '1.850,00')
  await find('.product-gallery .thumbnails button:nth-child(2)')
  const alternative = await evaluate(browser, 'document.querySelector(".product-gallery .thumbnails button:nth-child(2) img").src')
  await click('.product-gallery .thumbnails button:nth-child(2)')
  await until(browser, 'document.querySelector(".gallery-image img")?.src === ' + JSON.stringify(alternative))
  await click('.gallery-image')
  await find('.gallery-dialog[open] img')
  await until(browser, 'document.querySelector(".gallery-dialog[open] img")?.naturalWidth > 0')
  await capture('09-galeri')
  await click('.gallery-dialog .zoom-close')
  await find('.variant-picker a')
  await find('.related-products .product-card')
  await text('.product-detail-layout', 'Ürün yorumları')
  await capture('10-urun-detayi')
  if (await evaluate(browser, '!!document.querySelector("input[name=product-size]:enabled")')) {
    await click('input[name=product-size]:enabled')
  }
  await click('.detail-add-button')
  await text('main', 'Sepete Git')
  await capture('11-sepete-ekleme')
  await go('/c/cart-summary', '.confirm')
  await text('.cart-item .item-prices strong', '1.850,00')
  await click('.cart-item button[aria-label="Aynı ürünü ekle"]')
  await text('.totals .total dd', '3.700,00')
  await click('.coupon-toggle')
  await fill('.coupon-input input', 'HATALI')
  await submit('.coupon-input')
  await text('.coupon [role="alert"]', 'bulunamadı')
  await fill('.coupon-input input', 'atolye10')
  await submit('.coupon-input')
  await text('.coupon [role="status"]', 'ATOLYE10 uygulandı')
  await go('/c/cart-summary', '.confirm')
  await text('.coupon [role="status"]', 'ATOLYE10 uygulandı')
  await text('.totals .discount dd', '370,00')
  await text('.totals .total dd', '3.330,00')
  await capture('12-sepet')
  await click('.confirm')
  await until(browser, 'location.pathname === "/c/delivery"')
  await text('h1', 'Adres ve kargo')
  await find('.checkout-demo .address-fields input[inputmode="numeric"]')
  await fill('.checkout-demo .address-fields input[inputmode="numeric"]', '123')
  await submit('.checkout-demo .address-fields')
  await text('.market-error', 'posta kodu')
  const entries = ['Örnek Taraftar', 'İstanbul', 'Beşiktaş', 'Örnek Sokak 10', '34353']
  const addressFields = ['name', 'city', 'district', 'line', 'postal-code']
  for (const [index, value] of entries.entries()) {
    await fill('[name="delivery-' + addressFields[index] + '"]', value)
  }
  await fill('.checkout-demo .address-fields label:last-of-type select', 'express')
  await capture('13-adres-ve-kargo')
  await submit('.checkout-demo form')
  await text('h1', 'Ödeme')
  await submit('.checkout-demo form')
  await text('.market-error', 'ödeme yöntemi')
  await fill('.checkout-demo form select', 'Simüle kart')
  await capture('14-odeme')
  await submit('.checkout-demo form')
  await text('h1', 'Sipariş onayı')
  await text('.totals', 'Kupon')
  await text('.checkout-grid aside > strong', '3.409,00')
  await capture('15-siparis-ozeti')
  await click('.checkout-demo button.market-button')
  await text('h2', 'Siparişiniz onaylandı')
  await text('.checkout-demo .market-panel', '3.409,00')
  await capture('16-siparis-onayi')
  await go('/hediye-karti', '.gift-form')
  await submit('.gift-form')
  await text('.gift-form [role="alert"]', 'tutarını seçin')
  await click('.gift-form button[data-amount="1000"]')
  await fill('[name="gift-sender"]', 'Örnek Gönderen')
  await fill('[name="gift-recipient"]', 'Örnek Alıcı')
  await fill('[name="gift-email"]', 'gecersiz')
  await submit('.gift-form')
  await text('.gift-form [role="alert"]', 'geçerli bir e-posta')
  await fill('[name="gift-email"]', 'alici@example.invalid')
  await fill('[name="gift-date"]', '2000-01-01')
  await submit('.gift-form')
  await text('.gift-form [role="alert"]', 'bugün veya daha sonrası')
  const giftDate = await evaluate(browser, 'document.querySelector("[name=gift-date]").min')
  assert.match(giftDate, /^\d{4}-\d{2}-\d{2}$/)
  await fill('[name="gift-date"]', giftDate)
  await fill('[name="gift-note"]', 'İyi ki varsın')
  await submit('.gift-form')
  await text('.gift-form [role="status"]', 'sepete eklendi')
  await click('.gift-form [role="status"] a')
  await text('.cart-item', 'alici@example.invalid')
  await click('.coupon-toggle')
  await fill('.coupon-input input', 'ATOLYE10')
  await submit('.coupon-input')
  await text('.coupon [role="alert"]', 'Hediye kartları indirime dahil değildir')
  await click('.confirm')
  await text('.digital-delivery', 'Örnek Alıcı')
  await submit('.digital-delivery')
  await find('.checkout-demo form select')
  await fill('.checkout-demo form select', 'Simüle kart')
  await submit('.checkout-demo form')
  await text('h1', 'Sipariş onayı')
  await click('.checkout-demo button.market-button')
  await text('h2', 'Siparişiniz onaylandı')
  await text('.checkout-demo .gift-delivery-details', 'İyi ki varsın')
  await text('.checkout-demo .market-panel', '1.000,00')
  console.log('Kuponlu fiziksel sipariş ve kargosuz hediye kartı siparişi onaya kadar geçti.')
  if (process.env.KARTAL_FIREBASE === 'true') {
    await go('/kayit', '.auth-frame form')
    await fill('.auth-frame input[type="email"]', 'kayit@example.invalid')
    await fill('.auth-frame input[type="password"]', 'Hatali-2026')
    await submit('.auth-frame form')
    await text('.auth-frame [role="alert"]', 'şifreler eşleşmeli')
    await go('/sifremi-unuttum', '.auth-frame form')
    await fill('.auth-frame input[type="email"]', 'taraftar@example.invalid')
    await submit('.auth-frame form')
    await text('.auth-frame [role="status"]', 'sıfırlama bağlantısı')
    await go(productPath, '.product-detail-layout a[href^="/giris?next="]')
    await click('.product-detail-layout a[href^="/giris?next="]')
    await find('.auth-frame form')
    await submit('.auth-frame form')
    await text('.auth-frame [role="alert"]', 'e-posta')
    await fill('.auth-frame input[type="email"]', 'taraftar@example.invalid')
    await fill('.auth-frame input[type="password"]', 'KartalDemo-2026')
    await submit('.auth-frame form')
    await until(browser, 'location.pathname === ' + JSON.stringify(productPath))
    await find('.product-actions > button[aria-pressed]')
    await click('.product-actions > button[aria-pressed="false"]')
    await find('.product-actions > button[aria-pressed="true"]')
    await click('.account-trigger')
    await click('#account-panel a[href="/hesabim/profil"]')
    await find('.account-frame form')
    await text('h1', 'Profilim')
    await click('.account-navigation a[href="/hesabim/siparisler"]')
    await text('h1', 'Siparişlerim')
    await find('a[href="/hesabim/siparisler/ornek-siparis"]')
    await click('a[href="/hesabim/siparisler/ornek-siparis"]')
    await text('.account-frame', 'ornek-siparis')
    await capture('17-siparis-detayi')
    await click('.account-navigation a[href="/hesabim/adresler"]')
    await text('.account-frame', 'Örnek ev')
    await click('.account-frame section > button.market-button')
    await text('dialog[open] h2', 'Adres ekle')
    await submit('dialog[open] form')
    await text('dialog[open] [role="alert"]', 'posta kodu')
    await capture('18-adres-penceresi')
    const temporaryAddress = ['Test adresi', 'Örnek Alıcı', 'İstanbul', 'Beşiktaş', 'Örnek Sokak 25', '34353']
    for (const [index, value] of temporaryAddress.entries()) {
      await fill('dialog[open] form label:nth-child(' + (index + 1) + ') :is(input,textarea)', value)
    }
    await submit('dialog[open] form')
    await text('.account-frame', 'Test adresi')
    await evaluate(browser, '[...document.querySelectorAll(".account-frame article")].find(row => row.querySelector("h2")?.textContent === "Test adresi").querySelector("button").click()')
    await text('dialog[open] h2', 'Adresi düzenle')
    await fill('dialog[open] form label:first-child input', 'Güncel test adresi')
    await submit('dialog[open] form')
    await text('.account-frame', 'Güncel test adresi')
    await evaluate(browser, '[...document.querySelectorAll(".account-frame article")].find(row => row.querySelector("h2")?.textContent === "Güncel test adresi").querySelector("button:nth-child(2)").click()')
    await until(browser, '!document.querySelector(".account-frame")?.textContent.includes("Güncel test adresi")')
    await click('.account-navigation a[href="/hesabim/favoriler"]')
    await text('h1', 'Favorilerim')
    await find('.favorite-products li')
    await assertRegularPrice('.favorite-products ' + homeShirt, '1.850,00')
    await click('.favorite-products li button')
    await text('.account-frame', 'Henüz favori ürünün yok')
    await click('.account-navigation a[href="/hesabim/yorumlar"]')
    await text('h1', 'Yorumlarım')
    for (const [path, title] of [
      ['iadeler', 'İadelerim'], ['kuponlar', 'Kuponlarım'], ['mesajlar', 'Mesajlarım'], ['sifre-degistir', 'Şifre değiştir'],
    ]) {
      await click('.account-navigation a[href="/hesabim/' + path + '"]')
      await text('h1', title)
    }
    await fill('input[name="current-password"]', 'KartalDemo-2026')
    await fill('input[name="new-password"]', 'Gecici-Demo-2026')
    await fill('input[name="confirm-password"]', 'Gecici-Demo-2027')
    await submit('.account-frame form')
    await text('.account-frame [role="alert"]', 'aynı şekilde tekrar et')
    await go(productPath, '.detail-add-button')
    if (await evaluate(browser, '!!document.querySelector("input[name=product-size]:enabled")')) {
      await click('input[name=product-size]:enabled')
    }
    await click('.detail-add-button')
    await text('main', 'Sepete Git')
    await click('.account-trigger')
    await click('#account-panel a[href="/hesabim/kuponlar"]')
    await click('.account-frame article button.market-button')
    await text('.account-frame [role="status"]', 'Kupon sepetinize uygulandı')
    await click('.account-frame article a[href="/c/cart-summary"]')
    await text('.coupon [role="status"]', 'ATOLYE10 uygulandı')
    await click('.confirm')
    await find('.checkout-demo .address-fields')
    for (const [index, value] of entries.entries()) {
      await fill('[name="delivery-' + addressFields[index] + '"]', value)
    }
    await submit('.checkout-demo .address-fields')
    await text('h1', 'Ödeme')
    await find('.checkout-demo form select')
    await fill('.checkout-demo form select', 'Simüle kart')
    await submit('.checkout-demo form')
    await text('h1', 'Sipariş onayı')
    await click('.checkout-demo button.market-button')
    await text('h2', 'Siparişiniz onaylandı')
    const orderLink = await evaluate(browser, 'document.querySelector(".checkout-demo a[href^=\'/hesabim/siparisler/\']").pathname')
    await go(orderLink, '.account-frame article')
    await text('.account-frame article', 'Kupon ATOLYE10')
    await go('/hesabim/iadeler', '.return-form')
    await submit('.return-form')
    await text('.account-frame [role="alert"]', 'Bir sipariş seçin')
    await fill('[name="return-order"]', orderLink.split('/').at(-1))
    await fill('[name="return-reason"]', 'Örnek beden değişikliği')
    await submit('.return-form')
    await text('.return-requests', 'Örnek beden değişikliği')
    await go('/hesabim/iadeler', '.return-requests button')
    await click('.return-requests button')
    await text('.return-requests', 'İptal edildi')
    await go('/hesabim/mesajlar', '.message-form button:enabled')
    await submit('.message-form')
    await text('.account-frame [role="alert"]', 'Konuyu ve mesajınızı yazın')
    await fill('[name="message-subject"]', 'Deneme destek talebi')
    await fill('[name="message-body"]', 'Örnek siparişim için bilgi istiyorum.')
    await submit('.message-form')
    await text('.support-messages button', 'Yeni yanıt')
    await click('.support-messages button')
    await text('.support-messages', 'Otomatik örnek yanıt')
    await go('/hesabim/mesajlar', '.support-messages button')
    await text('.support-messages', 'Okundu')
    console.log('Hesap kuponu, kayıtlı sipariş, iade talebi ve destek mesajı doğrulandı.')
    console.log('Firebase hesap sayfaları, şifre formu doğrulaması, örnek sipariş ve adres pencereleri geçti.')
  }
  for (const path of ['/hakkimizda', '/sikca-sorulan-sorular', '/iletisim', '/gizlilik-politikasi', '/cerez-aydinlatma-metni', '/iptal-ve-iade-kosullari', '/uyelik-sozlesmesi', '/destek']) {
    await go(path, 'main h1')
  }
  const missing = await fetch(base + '/olmayan/proje/sayfasi')
  assert.equal(missing.status, 404)
  for (const [legacyPath, newPath] of [
    ['/u/addresses', '/hesabim/adresler'],
    ['/u/messages', '/hesabim/mesajlar'],
    ['/uyeliksiz-alisveris', '/c/delivery'],
    ['/cerez-ve-gizlilik-politikasi', '/gizlilik-politikasi'],
  ]) {
    const response = await fetch(base + legacyPath, { redirect: 'manual' })
    assert.equal(response.status, 302, legacyPath)
    assert.equal(new URL(response.headers.get('location'), base).pathname, newPath, legacyPath)
  }
  // Put a synthetic server failure into Nuxt’s error state in this isolated test tab.
  await evaluate(browser, 'document.querySelector("#__nuxt").__vue_app__.config.globalProperties.$nuxt.payload.error = { statusCode: 500, message: "Yerel test" }')
  await text('main h1', 'Bir sorun oluştu')
  await capture('19-genel-hata')
  await click('main button.market-button')
  await find('.hero-slider')
  await verifyHomeCatalogStates()
  assert.deepEqual(issues, [], 'Tarayıcı hata ve hidrasyon kayıtları')
  console.log('Mobil, tablet, masaüstü, hızlı önizleme, arama → ürün → sepet → ödeme → sipariş, SSG sayfası ve 404 geçti.')
} catch (error) {
  await capture('test-error')
  throw error
} finally {
  browser.close()
}
