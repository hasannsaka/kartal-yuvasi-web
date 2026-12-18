import type { Product } from '../../types/commerce'
import { slugify } from './categories.js'

function normalizeWords(value: string) {
  return slugify(value)
    .replace(/(^|-)(?:t-?(?:shirt|sirt|sort)|tisort|tee-?shirt)(?=-|$)/g, '$1tshirt')
    .replace(/(^|-)sweat-shirt(?=-|$)/g, '$1sweatshirt')
}

const exactProductTypes = new Set(['tshirt', 'polo', 'sweatshirt'])

export function prepareSearchCatalog(products: Product[]) {
  return products.map(product => ({
    product,
    code: slugify(product.code).replaceAll('-', ''),
    name: normalizeWords(product.name),
    brand: normalizeWords(product.brand ?? ''),
    typeWords: normalizeWords(product.type ?? '').split('-'),
    words: normalizeWords([
      product.name, product.code, product.brand, product.type, product.category, product.keywords
    ].filter(Boolean).join(' ')).split('-')
  }))
}

export function matchSearchProducts(catalog: ReturnType<typeof prepareSearchCatalog>, query: string, includeSeparateCollections = false) {
  const normalized = normalizeWords(query)
  if (!normalized) return []

  const segments = normalized.split('-')
  const code = segments.join('')
  const matches = []
  for (const entry of catalog) {
    if (entry.code === code) {
      matches.push({ product: entry.product, score: 100 })
      continue
    }
    if (entry.product.separateCollection && !includeSeparateCollections) continue
    if (!segments.every(segment => exactProductTypes.has(segment)
      ? entry.typeWords.includes(segment)
      : entry.words.some(word => word.includes(segment)))) continue

    let score = entry.name === normalized ? 30 : 0
    if (entry.name.includes(normalized)) score += 12
    if (entry.brand === normalized) score += 8
    if (segments.every(segment => entry.words.some(word => word.startsWith(segment)))) score += 4
    matches.push({ product: entry.product, score })
  }

  return matches.sort((a, b) => b.score - a.score).map(entry => entry.product)
}
