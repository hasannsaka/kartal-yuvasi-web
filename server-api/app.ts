import cors from 'cors'
import express, { type Request, type Response } from 'express'
import productsJson from './data/products.json' with { type: 'json' }
import categoriesJson from './data/categories.json' with { type: 'json' }
import brandsJson from './data/brands.json' with { type: 'json' }
import banners from './data/banners.json' with { type: 'json' }
import campaigns from './data/campaigns.json' with { type: 'json' }
import stores from './data/stores.json' with { type: 'json' }
import type { ApiError, ApiSuccess, Brand, Pagination, Product } from '../types/commerce'
import { slugify } from '../src/data/categories'
import { productAliases } from '../src/data/products'
import { prepareSearchCatalog, matchSearchProducts } from '../src/data/searchMatching'
import { getCatalogDiscount } from '../src/data/money'

const products: Product[] = productsJson as Product[]
const brands: Brand[] = brandsJson
const searchCatalog = prepareSearchCatalog(products)
const bySlug = new Map(products.map(product => [product.slug, product]))
type ProductResponse = Response<ApiSuccess<Product[]> | ApiError>

function success<T>(res: Response<ApiSuccess<T>>, data: T, pagination?: Pagination) {
  res.json({ data, ...(pagination ? { pagination } : {}) })
}

function failure(res: Response<ApiError>, status: number, code: string, message: string) {
  res.status(status).json({ error: { code, message } })
}

function belongs(product: Product, category: string) {
  if (category === 'indirim') return getCatalogDiscount(product.price, product.oldPrice) !== undefined
  if (product.collections?.includes(category)) return true
  if (product.separateCollection) return false
  return product.category === category || Boolean(product.audiences?.includes(category))
}

function list(req: Request, res: ProductResponse, initial: Product[], maximum = 100) {
  const { min, max, sort, size, category, brand, type, q, page = '1', limit = '24' } = req.query
  const vars = [page, limit, min, max, sort, size, category, brand, type, q]
  if (vars.some(value => value !== undefined && (typeof value !== 'string' || value.length > 120))) {
    return failure(res, 400, 'INVALID_QUERY', 'Sorgu parametreleri tek bir metin olmalı.')
  }
  const pageNumber = Number(page)
  const perPage = Number(limit)
  const minPrice = min === undefined ? 0 : Number(min)
  const maxPrice = max === undefined ? Infinity : Number(max)
  if (!/^\d+$/.test(String(page)) || !/^\d+$/.test(String(limit)) ||
    !Number.isSafeInteger(pageNumber) || pageNumber < 1 || pageNumber > 100000 ||
    !Number.isSafeInteger(perPage) || perPage < 1 || perPage > maximum ||
    !Number.isFinite(minPrice) || minPrice < 0 || maxPrice < minPrice || (max !== undefined && !Number.isFinite(maxPrice)) ||
    (sort !== undefined && !['price-asc', 'price-desc', 'newest', 'best-sellers'].includes(String(sort)))) {
    return failure(res, 400, 'INVALID_QUERY', 'Fiyat, sıralama veya sayfalama parametresi geçersiz.')
  }
  const matching = typeof q === 'string' && q.trim()
    ? new Set(matchSearchProducts(searchCatalog, q, req.query.scope === 'all').map(product => product.code))
    : null
  const narrow = initial.filter(product => (
    (!category || belongs(product, String(category))) &&
    (!brand || slugify(product.brand) === slugify(String(brand))) &&
    (!size || product.sizes.includes(String(size))) &&
    (!type || slugify(product.type) === slugify(String(type))) &&
    product.price >= minPrice && product.price <= maxPrice &&
    (!matching || matching.has(product.code))
  ))
  if (sort === 'price-asc') narrow.sort((a, b) => a.price - b.price)
  if (sort === 'price-desc') narrow.sort((a, b) => b.price - a.price)
  if (sort === 'newest') narrow.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)))
  if (sort === 'best-sellers') narrow.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)))
  const start = (pageNumber - 1) * perPage
  return success(res, narrow.slice(start, start + perPage), {
    page: pageNumber, limit: perPage, total: narrow.length, pages: Math.ceil(narrow.length / perPage),
  })
}

export const api = express()
api.disable('x-powered-by')
api.use(cors({ methods: ['GET', 'HEAD'] }))
api.get('/api/health', (_, res) => success(res, { status: 'ok', service: 'kartal-catalog' }))
api.get('/api/products', (req, res) => list(req, res, products))
api.get('/api/products/:slug/related', (req, res) => {
  const product = bySlug.get(productAliases[req.params.slug] ?? req.params.slug)
  if (!product) return failure(res, 404, 'PRODUCT_NOT_FOUND', 'Ürün bulunamadı.')
  const related = products.filter(item => item.id !== product.id && item.type === product.type &&
    (item.category === product.category || Boolean(item.audiences?.includes(product.category))) &&
    Boolean(item.separateCollection) === Boolean(product.separateCollection))
  return success(res, related.slice(0, 8))
})
api.get('/api/products/:slug', (req, res) => {
  const product = bySlug.get(productAliases[req.params.slug] ?? req.params.slug)
  if (!product) return failure(res, 404, 'PRODUCT_NOT_FOUND', 'Ürün bulunamadı.')
  return success(res, product)
})
api.get('/api/categories', (_, res) => success(res, categoriesJson))
api.get('/api/categories/:slug/products', (req, res) => {
  if (!categoriesJson.some(item => item.slug === req.params.slug)) return failure(res, 404, 'CATEGORY_NOT_FOUND', 'Kategori bulunamadı.')
  return list(req, res, products.filter(product => belongs(product, req.params.slug)), 300)
})
api.get('/api/categories/:slug', (req, res) => {
  const item = categoriesJson.find(category => category.slug === req.params.slug)
  if (!item) return failure(res, 404, 'CATEGORY_NOT_FOUND', 'Kategori bulunamadı.')
  return success(res, item)
})
api.get('/api/brands', (_, res) => success(res, brands))
api.get('/api/brands/:slug/products', (req, res) => {
  if (!brands.some(item => item.slug === req.params.slug)) return failure(res, 404, 'BRAND_NOT_FOUND', 'Marka bulunamadı.')
  return list(req, res, products.filter(product => slugify(product.brand) === req.params.slug), 300)
})
api.get('/api/brands/:slug', (req, res) => {
  const item = brands.find(brand => brand.slug === req.params.slug)
  if (!item) return failure(res, 404, 'BRAND_NOT_FOUND', 'Marka bulunamadı.')
  return success(res, item)
})
api.get('/api/campaigns', (_, res) => success(res, campaigns))
api.get('/api/banners', (_, res) => success(res, banners))
api.get('/api/stores', (_, res) => success(res, stores))
api.get('/api/search', (req, res) => {
  if (typeof req.query.q !== 'string' || !req.query.q.trim()) return failure(res, 400, 'MISSING_QUERY', 'Arama sözcüğü gerekli.')
  return list(req, res, products, 300)
})
api.get('/api/suggestions', (req, res) => {
  if (typeof req.query.q !== 'string' || req.query.q.length > 120) return failure(res, 400, 'INVALID_QUERY', 'Arama sözcüğü geçersiz.')
  return success(res, matchSearchProducts(searchCatalog, req.query.q).slice(0, 8))
})
api.use((_req, res) => failure(res, 404, 'NOT_FOUND', 'API ucu bulunamadı.'))
