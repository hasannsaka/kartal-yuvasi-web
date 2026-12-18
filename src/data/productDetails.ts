import type { Product } from '../../types/commerce'
import { companionProducts, jerseyProducts, productAliases } from './products.js'

export function canonicalProductSlug(slug: string) {
  return productAliases[slug] ?? slug
}

export function findJerseyProduct(gender: string, variantId: string) {
  return jerseyProducts.find(product => product.gender === gender && product.jerseyVariantId === variantId)
}

export function getProductVariants(product: Product) {
  if (product.variantOptions?.length) return product.variantOptions
  return product.jerseyVariantId
    ? jerseyProducts.filter(candidate => candidate.gender === product.gender)
    : []
}

export function getCompanionProducts(product: Product) {
  return product.gender === 'Erkek' && product.jerseyVariantId ? companionProducts : []
}
