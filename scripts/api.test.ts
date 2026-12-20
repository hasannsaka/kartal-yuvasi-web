import assert from 'node:assert/strict'
import { once } from 'node:events'
import { after, before, test } from 'node:test'
import type { AddressInfo } from 'node:net'
import { api } from '../server-api/app'
import type { ApiError, ApiSuccess, Product } from '../types/commerce'

const server = api.listen(0, '127.0.0.1')
let base = ''
before(async () => {
  if (!server.listening) await once(server, 'listening')
  base = 'http://127.0.0.1:' + (server.address() as AddressInfo).port + '/api'
})
after(() => new Promise<void>((resolve, reject) => server.close(error => error ? reject(error) : resolve())))

async function read<T>(path: string) {
  const response = await fetch(base + path, { headers: { Origin: 'http://localhost:3000' } })
  assert.equal(response.status, 200, path)
  assert.equal(response.headers.get('access-control-allow-origin'), '*')
  return await response.json() as ApiSuccess<T>
}

test('örnek katalogdaki uçlar ve ürün ilişkileri yanıt verir', async () => {
  const { data: products, pagination } = await read<Product[]>('/products?limit=4')
  assert.ok((pagination?.total ?? 0) >= 100)
  const { data: categories } = await read<{ slug: string }[]>('/categories')
  const { data: brands } = await read<{ slug: string }[]>('/brands')
  assert.ok(categories.length >= 10)
  assert.ok(brands.length >= 8)
  const slug = products[0].slug
  const category = categories[0].slug
  const brand = brands[0].slug
  for (const path of ['/health', '/banners', '/campaigns', '/stores', '/search?q=forma', '/suggestions?q=forma',
    '/products/' + slug, '/products/' + slug + '/related', '/brands/' + brand, '/brands/' + brand + '/products',
    '/categories/' + category, '/categories/' + category + '/products']) {
    assert.ok((await read(path)).data, path)
  }
})

test('ürün ve kategori sorguları fiyat süzme, sıralama ve sayfalama uygular', async () => {
  const { data: categories } = await read<{ slug: string }[]>('/categories')
  for (const path of ['/products', ...categories.slice(0, 1).map(category => '/categories/' + category.slug + '/products')]) {
    const first = await read<Product[]>(path + '?min=100&sort=price-asc&limit=3&page=1')
    const second = await read<Product[]>(path + '?min=100&sort=price-asc&limit=3&page=2')
    const prices = [...first.data, ...second.data].map(row => row.price)
    assert.ok(prices.length > 3)
    assert.ok(prices.every(price => price >= 100))
    assert.deepEqual(prices, prices.toSorted((a, b) => a - b))
    assert.equal(second.pagination?.page, 2)
    assert.ok(second.data.every(product => !first.data.some(row => row.id === product.id)))
  }
})

test('indirim uçları yalnızca gerçekten indirimli 52 ürünü döndürür', async () => {
  const { data: sale } = await read<Product[]>('/categories/indirim/products?limit=100')
  assert.equal(sale.length, 52)
  assert.ok(sale.every(product => product.price > 0 && (product.oldPrice ?? 0) > product.price))
  const { data: listed } = await read<Product[]>('/products?category=indirim&limit=100')
  assert.deepEqual(listed, sale)
  for (const [slug, price] of [['erkek-ic-saha-forma-ka-0001', 1850], ['cocuk-deplasman-forma-ka-0005', 1450]] as const) {
    const { data: product } = await read<Product>('/products/' + slug)
    assert.equal(product.price, price)
    assert.equal(product.oldPrice, undefined)
  }
})

test('API hataları durum kodu ve tutarlı gövde döndürür', async () => {
  for (const [path, status, code] of [
    ['/products?sort=invalid', 400, 'INVALID_QUERY'],
    ['/products?min=500&max=100', 400, 'INVALID_QUERY'],
    ['/search', 400, 'MISSING_QUERY'],
    ['/products/yok', 404, 'PRODUCT_NOT_FOUND'],
    ['/categories/yok/products', 404, 'CATEGORY_NOT_FOUND'],
    ['/yok', 404, 'NOT_FOUND'],
  ] as const) {
    const response = await fetch(base + path)
    const body = await response.json() as ApiError
    assert.equal(response.status, status)
    assert.equal(body.error.code, code)
    assert.ok(body.error.message)
  }
})
