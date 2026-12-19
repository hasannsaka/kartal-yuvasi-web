import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { openChrome, evaluate, until } from './chrome-harness.mjs'

const base = process.env.KARTAL_URL ?? 'http://127.0.0.1:3000'
const browser = await openChrome()
const issues = []
const captureDirectory = process.env.KARTAL_CAPTURE_DIR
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

async function capture(name) {
  if (!captureDirectory) return
  await mkdir(captureDirectory, { recursive: true })
  await evaluate(browser, 'document.fonts.ready')
  await evaluate(browser, 'Promise.race([Promise.all([...document.images].filter(img => { const box = img.getBoundingClientRect(); return box.top < innerHeight && box.bottom > 0 && box.width > 0 }).map(img => img.decode().catch(() => {}))), new Promise(resolve => setTimeout(resolve, 1200))])')
  const { data } = await browser.call('Page.captureScreenshot', { format: 'jpeg', quality: 86 })
  await writeFile(join(captureDirectory, name + '.jpg'), Buffer.from(data, 'base64'))
}

async function verifyBrandStrip() {
  await browser.call('Emulation.setEmulatedMedia', {
    features: [{ name: 'prefers-reduced-motion', value: 'reduce' }]
  })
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
  await until(browser, `document.querySelector(".brands").scrollLeft !== ${start}`)
  await browser.call('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y })
  const held = await evaluate(browser, 'document.querySelector(".brands").scrollLeft')
  const hovered = await evaluate(browser, 'new Promise(resolve => setTimeout(() => resolve(document.querySelector(".brands").scrollLeft), 200))')
  assert.equal(hovered, held, 'Fare marka şeridinin üzerindeyken kayma durmalı')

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
  await browser.call('Emulation.setEmulatedMedia', { features: [] })
  await go('/', '.hero-slider')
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
  await go('/kampanyalar', '.campaign-link')
  await go('/satis-noktalarimiz', '.store-directory')
  await go('/', '.hero-slider')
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
  await capture('06-forma-baskisi')

  await go('/arama?q=forma', '.catalog-products a')
  await capture('07-arama')
  await click('.quick-preview-button')
  await find('dialog[open][aria-labelledby="preview-title"]')
  await capture('08-hizli-onizleme')
  await click('dialog[open] a')
  await find('.detail-add-button:not([disabled])')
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
  await capture('12-sepet')
  await click('.confirm')
  await until(browser, 'location.pathname === "/c/delivery"')
  await text('h1', 'Adres ve kargo')
  await find('.checkout-demo .address-fields input[inputmode="numeric"]')
  await fill('.checkout-demo .address-fields input[inputmode="numeric"]', '123')
  await submit('.checkout-demo .address-fields')
  await text('.market-error', 'posta kodu')
  const entries = ['Örnek Taraftar', 'İstanbul', 'Beşiktaş', 'Örnek Sokak 10', '34353']
  for (const [index, value] of entries.entries()) {
    await fill('.checkout-demo form label:nth-child(' + (index + 1) + ') :is(input,textarea)', value)
  }
  await capture('13-adres-ve-kargo')
  await submit('.checkout-demo form')
  await text('h1', 'Ödeme')
  await submit('.checkout-demo form')
  await text('.market-error', 'ödeme yöntemi')
  await fill('.checkout-demo form select', 'Simüle kart')
  await capture('14-odeme')
  await submit('.checkout-demo form')
  await text('h1', 'Sipariş onayı')
  await capture('15-siparis-ozeti')
  await click('.checkout-demo button.market-button')
  await text('h2', 'Siparişiniz onaylandı')
  await capture('16-siparis-onayi')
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
    await go('/giris', '.auth-frame form')
    await submit('.auth-frame form')
    await text('.auth-frame [role="alert"]', 'e-posta')
    await fill('.auth-frame input[type="email"]', 'taraftar@example.invalid')
    await fill('.auth-frame input[type="password"]', 'KartalDemo-2026')
    await submit('.auth-frame form')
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
    await click('dialog[open] button[type="button"]')
    await click('.account-frame article button[type="button"]')
    await text('dialog[open] h2', 'Adresi düzenle')
    await click('dialog[open] button[type="button"]')
    await click('.account-navigation a[href="/hesabim/favoriler"]')
    await text('h1', 'Favorilerim')
    await click('.account-navigation a[href="/hesabim/yorumlar"]')
    await text('h1', 'Yorumlarım')
    console.log('Firebase giriş, kayıt ve sıfırlama formları, örnek sipariş, adres pencereleri, favoriler ve yorumlar görüntülendi.')
  }
  for (const path of ['/hakkimizda', '/sikca-sorulan-sorular', '/iletisim', '/cerez-aydinlatma-metni', '/iptal-ve-iade-kosullari', '/uyelik-sozlesmesi', '/destek']) {
    await go(path, 'main h1')
  }
  const missing = await fetch(base + '/olmayan/proje/sayfasi')
  assert.equal(missing.status, 404)
  // Put a synthetic server failure into Nuxt’s error state in this isolated test tab.
  await evaluate(browser, 'document.querySelector("#__nuxt").__vue_app__.config.globalProperties.$nuxt.payload.error = { statusCode: 500, message: "Yerel test" }')
  await text('main h1', 'Bir sorun oluştu')
  await capture('19-genel-hata')
  await click('main button.market-button')
  await find('.hero-slider')
  assert.deepEqual(issues, [], 'Tarayıcı hata ve hidrasyon kayıtları')
  console.log('Mobil, tablet, masaüstü, hızlı önizleme, arama → ürün → sepet → ödeme → sipariş, SSG sayfası ve 404 geçti.')
} catch (error) {
  await capture('test-error')
  throw error
} finally {
  browser.close()
}
