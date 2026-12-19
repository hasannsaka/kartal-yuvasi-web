
import assert from 'node:assert/strict'
import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { catalogCategories, categorySections, slugify } from '../src/data/categories'
import { getCatalogProducts } from '../src/data/catalog'
import exampleProducts from '../server-api/data/products.json' with { type: 'json' }
import type { ApiSuccess, Brand, Product } from '../types/commerce'

const api = process.env.KARTAL_API_URL ?? 'http://127.0.0.1:3001/api'
const web = process.env.KARTAL_URL ?? 'http://127.0.0.1:4311'
const snapshot = process.env.KARTAL_AUDIT_SNAPSHOT
const comparison = process.env.KARTAL_AUDIT_COMPARE
const output = process.env.KARTAL_AUDIT_REPORT ?? resolve('docs/KATALOG-TESLIM-SAYIMI.md')
for (const value of [api, web]) {
  assert.ok(['localhost', '127.0.0.1', '[::1]'].includes(new URL(value).hostname), 'Bu denetim yerel proje için çalışır.')
}

async function json<T>(path: string) {
  const response = await fetch(api + path)
  assert.equal(response.status, 200, path)
  return await response.json() as ApiSuccess<T>
}

function codes(products: Product[]) {
  return products.map(product => product.code).sort()
}

const rows: { path: string; count: number; initial: number }[] = []
for (const category of catalogCategories.filter(item => !item.routeName)) {
  const base = '/categories/' + category.slug + '/products'
  const { data, pagination } = await json<Product[]>(base + '?limit=300')
  assert.equal(data.length, pagination?.total, base)
  const parts = categorySections(category, true).flatMap(section => [
    { section: section.slug, item: undefined },
    ...(section.children ?? []).map(item => ({ section: section.slug, item: item.slug })),
  ])
  for (const { section, item } of [{ section: undefined, item: undefined }, ...parts]) {
    const path = '/' + [category.slug, section, item].filter(Boolean).join('/')
    const expected = getCatalogProducts(category.slug, section, item, { items: data, supplementary: [] })
    const count = expected.length
    assert.equal(new Set(codes(expected)).size, count, path + ' yinelenen ürün')
    const response = await fetch(web + path)
    assert.equal(response.status, 200, path)
    const html = await response.text()
    assert.match(html, /<meta[^>]+property="og:image"/, path + ' Open Graph görseli')
    const countLabel = html.match(/<p\b[^>]*class="result-count"[^>]*>\s*(\d+)\s+ürün/)
    const initial = (html.match(/class="[^"]*\bproduct-card--listing\b[^"]*"/g) ?? []).length
    assert.equal(Number(countLabel?.[1] ?? 0), count, path + ' SSR ürün sayısı')
    assert.equal(initial, Math.min(count, 12), path + ' ilk sayfa')
    for (const product of expected.slice(0, 12)) {
      assert.ok(html.includes('href="/urunler/' + product.slug + '"'), path + ' ' + product.slug)
    }
    rows.push({ path, count, initial })
  }
}
assert.equal(rows.length, 148)
assert.equal(new Set(rows.map(row => row.path)).size, rows.length)

const { data: brands } = await json<Brand[]>('/brands')
assert.ok(brands.length >= 8)
const expectedAll = exampleProducts as Product[]
assert.equal(new Set(brands.map(brand => brand.slug)).size, brands.length)
assert.ok(expectedAll.every(product => brands.some(brand => brand.name === product.brand)))
const brandCounts: { name: string; count: number; slug: string }[] = []
for (const brand of brands) {
  const expected = expectedAll.filter(product => product.brand === brand.name)
  const path = '/brands/' + brand.slug + '/products'
  const { data, pagination } = await json<Product[]>(path + '?limit=300')
  assert.ok(expected.length > 0, brand.name)
  assert.deepEqual(codes(data), codes(expected), path)
  assert.equal(pagination?.total, expected.length, path)
  let filtered: Product[] = []
  const pageSize = 10
  for (let page = 1; page <= Math.ceil(expected.length / pageSize); page++) {
    const params = new URLSearchParams({ brand: brand.name, page: String(page), limit: String(pageSize), sort: 'price-asc' })
    const result = await json<Product[]>('/products?' + params)
    assert.equal(result.pagination?.total, expected.length, brand.name)
    filtered = filtered.concat(result.data)
  }
  assert.deepEqual(codes(filtered), codes(expected), brand.name + ' marka filtresi')
  assert.deepEqual(filtered.map(product => product.price), filtered.map(product => product.price).toSorted((a, b) => a - b), brand.name)
  brandCounts.push({ name: brand.name, count: data.length, slug: slugify(brand.name) })
}


if (!snapshot) {
  for (let start = 0; start < expectedAll.length; start += 5) {
    await Promise.all(expectedAll.slice(start, start + 5).map(async product => {
      const path = '/urunler/' + product.slug
      const page = await fetch(web + path)
      assert.equal(page.status, 200, path)
      const html = await page.text()
      assert.match(html, /<meta[^>]+property="og:image"/, path)
      const imageSources = new Set([...html.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g)].map(match => match[1]))
      for (const image of [product.image, product.secondImage]) {
        assert.ok(image && imageSources.has(image), path + ' galeri ' + image)
      }
    }))
  }
}

if (snapshot) {
  await writeFile(snapshot, JSON.stringify({ rows, brands: brandCounts }, null, 2) + '\n')
} else {
  const prior = comparison ? JSON.parse(await readFile(comparison, 'utf8')) as { rows: typeof rows; brands: typeof brandCounts } : undefined
  const before = new Map(prior?.rows.map(row => [row.path, row.count]))
  const priorBrands = new Map(prior?.brands.map(row => [row.slug, row.count]))
  const few = rows.filter(row => row.count === 1).length
  const none = rows.filter(row => row.count === 0).length
  const lines = [
    '# Kategori ve marka sayımı',
    '',
    'Toplamlar çalışan yerel Express verisiyle hesaplandı ve Nuxt’un ilk HTML yanıtındaki toplam ile görünen kartlara karşı doğrulandı. Her satır kendi filtresiz adresinin benzersiz ürünlerini sayar. Bir ürün birden fazla ilgili bölümde görünebilir.',
    '',
    expectedAll.length + ' ürün detayının ilk HTML’inde doğru birincil ve alternatif fotoğraf ile Open Graph görseli doğrulandı.',
    '',
    '**' + rows.length + ' adres, ' + none + ' boş adres, ' + few + ' tek ürünlü adres.** Tek ürünlü adresler sınırlı çeşit anlamına gelir. PDF her alt kategori için bir alt sınır tanımlamaz.',
    '',
    '| Katalog adresi | 70 commit’lik sürüm | Son toplam | İlk sayfada |',
    '|---|---:|---:|---:|',
    ...rows.map(row => '| \x60' + row.path + '\x60 | ' + (before.get(row.path) ?? '—') + ' | ' + row.count + ' | ' + row.initial + ' |'),
    '',
    '## Markalar',
    '',
    'Her marka için JSON, Express marka listesi, filtreli ürün uçları, sayfalama ve artan fiyat sırası aynı ürün kümesiyle doğrulandı.',
    '',
    '| Marka | 70 commit’lik sürüm | Son toplam |',
    '|---|---:|---:|',
    ...brandCounts.map(row => '| ' + row.name + ' | ' + (priorBrands.get(row.slug) ?? '—') + ' | ' + row.count + ' |'),
    '| **Toplam** | **' + (prior?.brands.reduce((sum, row) => sum + row.count, 0) ?? '—') + '** | **' + brandCounts.reduce((sum, row) => sum + row.count, 0) + '** |',
    '',
  ]
  await writeFile(output, lines.join('\n'))
}
console.log(rows.length + ' kategori adresi, ' + brands.length + ' marka' + (snapshot ? '' : ' ve ' + expectedAll.length + ' ürün galerisi') + ' doğrulandı.')
