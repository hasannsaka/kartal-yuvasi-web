import { catalogCategories, slugify } from './categories.js'
import type { CatalogList, Product, CatalogFilters, CatalogField } from '../../types/commerce'
import { bestSellerProducts } from './products.js'
import { getCatalogDiscount } from './money.js'

export const catalogSortOptions = [
  { value: 'newest', label: 'En yeniler' },
  { value: 'price-asc', label: 'Fiyata göre artan' },
  { value: 'price-desc', label: 'Fiyata göre azalan' },
  { value: 'best-sellers', label: 'Çok satanlar' }
]
const bestsellerRank = new Map(bestSellerProducts.map((product, index) => [product.code, index]))
const audienceLabels = Object.fromEntries(
  catalogCategories.map(category => [category.slug, category.text])
)
const categoryHighlights: Record<string, string[]> = {
  futbol: ['KA-0001', 'KA-0002', 'KA-0003'],
  erkek: ['KA-0001', 'KA-0003', 'KA-0002'],
  kadin: ['KA-0180', 'KA-0012', 'KA-0181'],
  cocuk: ['KA-0004', 'KA-0188', 'KA-0005'],
  bebek: ['KA-0203', 'KA-0016', 'KA-0198'],
  aksesuar: ['KA-0017', 'KA-0022', 'KA-0018'],
}
const archiveItemAliases: Record<string, string> = { 'aksesuar-rozet': 'rozet', 'aksesuar-uyku-seti': 'uyku-seti' }

export function getCatalogProducts(category: string, section: string | undefined, item: string | undefined, snapshot: CatalogList) {
  const { items, supplementary, orderedSections } = snapshot
  const candidates = section ? [...items, ...supplementary] : items
  const source = category === 'indirim' || section === 'indirimli'
    ? candidates.filter(product => getCatalogDiscount(product.price, product.oldPrice) !== undefined)
    : candidates
  const ordered = section && orderedSections?.[[section, item].filter(Boolean).join('/')]
  if (ordered) {
    const byCode = new Map(source.map(product => [product.code, product]))
    return ordered.map(code => byCode.get(code)).filter((product): product is Product => Boolean(product))
  }

  const results = source.filter(product => {
    if (section === 'one-cikanlar') return product.featured
    if (section === 'yeni-urunler') return product.isNew
    if (section === 'hediyelik-esya') return product.gift
    if (section === 'indirimli') return true
    if (!section) return true

    const sectionItems = product.sectionsByAudience?.[category]?.[section]
    const type = item && (archiveItemAliases[item] ?? item)
    if (sectionItems) return !type || sectionItems.includes(type)
    if (product.sectionsByAudience?.[category] || !product.sections.includes(section)) return false
    return !type || slugify(product.type) === type
  })
  const priority = section ? [] : categoryHighlights[category] ?? []
  if (!priority.length) return results
  const rank = new Map(priority.map((code, index) => [code, index]))
  return results.sort((a, b) => (rank.get(a.code) ?? priority.length) - (rank.get(b.code) ?? priority.length))
}

function options(values: string[]) {
  return [...new Set(values)].map(value => ({ value, label: value }))
}

export function getCatalogFields(products: Product[]) {
  const audiences = options(products.flatMap(product => product.audiences ?? [product.category]))
    .map(option => ({ ...option, label: audienceLabels[option.value] ?? option.value }))

  const fields: CatalogField[] = [
    { key: 'audience', label: 'Kategori', options: audiences.length > 1 ? audiences : [] },
    { key: 'type', label: 'Ürün türü', options: options(products.map(product => product.type)) },
    { key: 'size', label: 'Beden', options: options(products.flatMap(product => product.sizes ?? [])) },
    { key: 'brand', label: 'Marka', options: options(products.map(product => product.brand)) }
  ]
  return fields.filter(field => field.options.length)
}

export function parseCatalogPrice(value: unknown) {
  if (typeof value !== 'string' || !value.trim()) return undefined
  const price = Number(value)
  return Number.isFinite(price) && price >= 0 ? price : undefined
}

export function filterCatalogProducts(products: Product[], filters: CatalogFilters, sort: string) {
  const results = products.filter(product =>
    (filters.min === undefined || product.price >= filters.min) &&
    (filters.max === undefined || product.price <= filters.max) &&
    (!filters.audience || product.category === filters.audience ||
      product.audiences?.includes(filters.audience) || product.sectionsByAudience?.[filters.audience]) &&
    (!filters.type || product.type === filters.type) &&
    (!filters.size || product.sizes?.includes(filters.size)) &&
    (!filters.brand || product.brand === filters.brand)
  )

  if (sort === 'price-asc') return results.sort((a, b) => a.price - b.price)
  if (sort === 'price-desc') return results.sort((a, b) => b.price - a.price)
  if (sort === 'newest') return results.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)))
  if (sort === 'best-sellers') {
    return results.sort((a, b) => (bestsellerRank.get(a.code) ?? Infinity) - (bestsellerRank.get(b.code) ?? Infinity))
  }
  return results
}
