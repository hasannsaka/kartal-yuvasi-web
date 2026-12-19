import assert from 'node:assert/strict'
import { openChrome, evaluate, until } from './chrome-harness.mjs'

const base = process.env.KARTAL_URL ?? 'http://127.0.0.1:3000'
const browser = await openChrome()
const issues = []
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

try {
  for (const width of [390, 768, 1440, 1920]) {
    await browser.call('Emulation.setDeviceMetricsOverride', { width, height: 920, deviceScaleFactor: 1, mobile: width === 390 })
    await go('/', '.hero-slider')
    assert.ok(await evaluate(browser, 'document.documentElement.scrollWidth <= innerWidth + 2'), 'Yatay taşma: ' + width)
    if (width === 390) {
      await click('button[aria-label="Menü"]')
      await find('button[aria-label="Menü"][aria-expanded="true"]')
    }
  }
  await evaluate(browser, 'document.querySelector("#forma-tasarla").scrollIntoView({ block: "center" })')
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

  await go('/arama?q=forma', '.catalog-products a')
  await click('.quick-preview-button')
  await find('dialog[open][aria-labelledby="preview-title"]')
  await click('dialog[open] a')
  await find('.detail-add-button:not([disabled])')
  if (await evaluate(browser, '!!document.querySelector("input[name=product-size]:enabled")')) {
    await click('input[name=product-size]:enabled')
  }
  await click('.detail-add-button')
  await text('main', 'Sepete Git')
  await go('/c/cart-summary', '.confirm')
  await click('.confirm')
  await text('h1', 'Adres ve kargo')
  await submit('.checkout-demo .address-fields')
  await text('.market-error', 'posta kodu')
  const entries = ['Örnek Taraftar', 'İstanbul', 'Beşiktaş', 'Örnek Sokak 10', '34353']
  for (const [index, value] of entries.entries()) {
    await fill('.checkout-demo form label:nth-child(' + (index + 1) + ') :is(input,textarea)', value)
  }
  await submit('.checkout-demo form')
  await text('h1', 'Ödeme')
  await fill('.checkout-demo form select', 'Simüle kart')
  await submit('.checkout-demo form')
  await text('h1', 'Sipariş onayı')
  await click('.checkout-demo button.market-button')
  await text('h2', 'Siparişiniz onaylandı')
  if (process.env.KARTAL_FIREBASE === 'true') {
    await go('/kayit', '.auth-frame form')
    await go('/sifremi-unuttum', '.auth-frame form')
    await go('/giris', '.auth-frame form')
    await fill('.auth-frame input[type="email"]', 'taraftar@example.invalid')
    await fill('.auth-frame input[type="password"]', 'KartalDemo-2026')
    await submit('.auth-frame form')
    await text('h1', 'Profilim')
    await go('/hesabim/siparisler/ornek-siparis', '.account-frame')
    await text('.account-frame', 'ornek-siparis')
    await go('/hesabim/adresler', '.account-frame')
    await text('.account-frame', 'Örnek ev')
    await click('.account-frame section > button.market-button')
    await text('dialog[open] h2', 'Adres ekle')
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
  await go('/hakkimizda', '.information-page')
  const missing = await fetch(base + '/olmayan/proje/sayfasi')
  assert.equal(missing.status, 404)
  assert.deepEqual(issues, [], 'Tarayıcı hata ve hidrasyon kayıtları')
  console.log('Mobil, tablet, masaüstü, hızlı önizleme, arama → ürün → sepet → ödeme → sipariş, SSG sayfası ve 404 geçti.')
} finally {
  browser.close()
}
