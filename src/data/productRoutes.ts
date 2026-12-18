import type { Product } from '../../types/commerce'

export function productLocation(product: Pick<Product, 'slug'>) {
  return { name: 'product-detail', params: { slug: product.slug } }
}

export function productShard(slug: string) {
  let hash = 0
  for (const character of slug) hash = (Math.imul(hash, 31) + (character.codePointAt(0) ?? 0)) >>> 0
  return hash % 24
}
