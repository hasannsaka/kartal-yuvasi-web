import assert from 'node:assert/strict'
import { access } from 'node:fs/promises'
import test from 'node:test'
import products from '../server-api/data/products.json' with { type: 'json' }
import banners from '../server-api/data/banners.json' with { type: 'json' }

test('her ürün türü kendi katalog çekimini kullanır ve yerel görseller bulunur', async () => {
  const typesByImage = new Map<string, string>()
  const paths = new Set<string>()
  for (const product of products) {
    const previous = typesByImage.get(product.image)
    assert.ok(!previous || previous === product.type, product.image + ' farklı ürün türlerine atanmış')
    typesByImage.set(product.image, product.type)
    paths.add(product.image)
    if (product.secondImage) paths.add(product.secondImage)
  }
  for (const banner of banners) {
    paths.add(banner.image)
    if (banner.mobileImage) paths.add(banner.mobileImage)
  }
  assert.ok(typesByImage.size >= 16)
  for (const path of paths) {
    assert.match(path, /^\/images\/studio\//)
    await access(new URL('../public' + path, import.meta.url))
  }
})
