import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import productsData from '../server-api/data/products.json' with { type: 'json' }
import categoriesData from '../server-api/data/categories.json' with { type: 'json' }
import banners from '../server-api/data/banners.json' with { type: 'json' }
import campaignData from '../server-api/data/campaigns.json' with { type: 'json' }
import search from '../public/catalog/search.json' with { type: 'json' }
import cart from '../public/catalog/links.json' with { type: 'json' }
import featured from '../src/data/featuredCatalog.json' with { type: 'json' }
import { catalogCategories, categorySections } from '../src/data/categories'
import { getCatalogProducts } from '../src/data/catalog'
import { categoryTiles, collectionBanners } from '../src/data/homeCollections'
import { getCatalogDiscount, isValidPrice } from '../src/data/money'
import type { Product } from '../types/commerce'

const products = productsData as Product[]
const file = (path: string) => readFile(new URL('../public' + path, import.meta.url))

test('261 katalog ürününün fiyat çiftleri ve indirim sınıflandırması geçerlidir', () => {
  assert.equal(products.length, 261)
  assert.equal(new Set(products.map(product => product.code)).size, 261)
  const discounted = products.filter(product => product.oldPrice !== undefined)
  assert.equal(discounted.length, 52)
  for (const product of products) {
    assert.ok(isValidPrice(product.price), product.code)
    const rate = getCatalogDiscount(product.price, product.oldPrice)
    if (product.oldPrice === undefined) assert.equal(rate, undefined, product.code)
    else assert.ok(rate !== undefined && rate > 0 && rate < 100, product.code)
  }
  const sample = products[0]
  const stale = { ...sample, code: 'INVALID', price: 0, oldPrice: 200 }
  const snapshot = { items: [...products, stale], supplementary: [], orderedSections: { indirimli: [stale.code, discounted[0].code] } }
  assert.deepEqual(getCatalogProducts('indirim', undefined, undefined, snapshot), discounted)
  assert.deepEqual(getCatalogProducts('erkek', 'indirimli', undefined, snapshot), [discounted[0]])
})

test('her ürün modelinin birincil fotoğrafı ve ikinci görünümü kendine ait', async () => {
  const seen = new Map<string, string>()
  for (const product of products) {
    const base = '/images/catalog/' + product.code.toLowerCase()
    assert.equal(product.image, base + '.webp')
    const secondary = base + (product.jerseyVariantId ? '-back.webp' : '-detail.webp')
    assert.equal(product.secondImage, secondary)
    assert.equal(product.hoverImage, secondary)
    for (const path of [product.image, secondary]) {
      const pixels = await file(path)
      const digest = createHash('sha256').update(pixels).digest('hex')
      assert.equal(seen.get(digest), undefined, path + ' ile ' + seen.get(digest))
      seen.set(digest, path)
    }
  }
  assert.deepEqual(search, products)
  const byCode = new Map(products.map(product => [product.code, product]))
  for (const collection of [featured.newest, featured.bestSellers, featured.jerseys, featured.companions]) {
    for (const product of collection) assert.deepEqual(product, byCode.get(product.code))
  }
  const cartImages: Record<string, string> = cart.images
  for (const product of products) assert.equal(cartImages[product.slug], product.image)
})

test('menü ve kampanyalar ürün fotoğrafı kullanmaz ve görselleri yüklenir', async () => {
  const cutouts = catalogCategories
    .flatMap(category => [category.image, ...(category.tiles ?? []).map(tile => tile.image)])
    .filter((path): path is string => Boolean(path))
  assert.equal(cutouts.length, 7)
  for (const path of cutouts) {
    assert.match(path, /^\/images\/menu\//)
    const bytes = await file(path)
    assert.equal(bytes.toString('ascii', 12, 16), 'VP8X', path)
    assert.ok(bytes[20] & 0x10, path + ' alpha kanalı gerekli')
  }
  const paths = [
    ...cutouts,
    ...banners.flatMap(banner => [banner.image, banner.mobileImage]),
    ...[...campaignData, ...categoryTiles, ...collectionBanners].map(campaign => campaign.image)
  ].filter((value): value is string => Boolean(value))
  assert.equal(paths.length, new Set(paths).size)
  for (const path of paths) {
    assert.match(path, /^\/images\/(?:campaigns\/|menu\/|studio\/hero-season(?:-mobile)?\.webp$)/)
    assert.ok((await file(path)).length > 0)
  }
})

test('aktif kategori bağlantıları ve arşiv alt bağlantıları doğru ürün gruplarını açar', () => {
  for (const { slug } of categoriesData) {
    const category = catalogCategories.find(item => item.slug === slug)
    assert.ok(category, slug)
    const items = products.filter(product => slug === 'indirim'
      ? getCatalogDiscount(product.price, product.oldPrice) !== undefined
      : product.collections?.includes(slug) ||
        (!product.separateCollection && (product.category === slug || product.audiences?.includes(slug))))
    const snapshot = { items, supplementary: [] }
    assert.ok(getCatalogProducts(slug, undefined, undefined, snapshot).length, slug)
    for (const section of categorySections(category, true)) {
      assert.ok(getCatalogProducts(slug, section.slug, undefined, snapshot).length, slug + '/' + section.slug)
      for (const item of section.children ?? []) {
        const route = [slug, section.slug, item.slug].join('/')
        const rows = getCatalogProducts(slug, section.slug, item.slug, snapshot)
        assert.ok(rows.length, route)
        assert.ok(rows.every(row => row.image.startsWith('/images/catalog/')), route)
      }
    }
  }
})
