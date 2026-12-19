import type { Product } from '../../types/commerce'
import featured from './featuredCatalog.json' with { type: 'json' }

export const newestProducts: Product[] = featured.newest as Product[]
export const bestSellerProducts: Product[] = featured.bestSellers as Product[]
export const jerseyProducts: Product[] = featured.jerseys as Product[]
export const companionProducts: Product[] = featured.companions as Product[]
export const productAliases: Record<string, string> = featured.aliases
export const archivedProductCategories: Record<string, string> = featured.archivedCategories
