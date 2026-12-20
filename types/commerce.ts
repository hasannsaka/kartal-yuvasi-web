import type { RouteLocationRaw } from 'vue-router'

export interface CategoryLink { text: string; slug: string; children?: CategoryLink[]; image?: string }
export interface Category extends CategoryLink {
  groups?: CategoryLink[]; tiles?: CategoryLink[]; brandMark?: boolean; sale?: boolean
  routeName?: string; parent?: string; collectionUrl?: string; emptyMessage?: string
}
export interface Brand { slug: string; name: string; description: string }
export interface Banner { align?: string; title: string; image: string; mobileImage?: string; to: RouteLocationRaw; alt?: string }
export interface CampaignTile { id: string | number; title: string; image: string; to: RouteLocationRaw; subtitle?: string }
export interface Campaign { slug: string; title: string; description: string; image: string; to: string }
export interface StaticImage { src: string; width: number; height: number }
export interface ProductVariant { id: string; slug: string; color: string; image: string }
export type JerseyAudience = 'Erkek' | 'Çocuk'
export type JerseyVariant = 'home' | 'away' | 'third'
export interface PrintPreview { active: boolean; name: string; number: string; league: string; validation: string }
export interface Product {
  standardSize?: string; modelCode?: string; priceFrom?: boolean; catalogOnly?: boolean
  quantitySelector?: boolean; bundleKind?: string; referenceUrl?: string
  id: string; code: string; slug: string; name: string; price: number; category: string; sections: string[]
  type: string; brand: string; color: string; image: string; sizes: string[]
  description?: string; detailName?: string; listingName?: string; displayBrand?: string; navigationCategory?: string
  oldPrice?: number; hoverImage?: string; secondImage?: string; zoomImage?: string; additionalImages?: string[]
  availableSizes?: string[]; audiences?: string[]; collections?: string[]; sectionsByAudience?: Record<string, Record<string, string[]>>
  featured?: boolean; isNew?: boolean; gift?: boolean; inStock?: boolean; separateCollection?: boolean
  requiresSize?: boolean; licensed?: boolean; domestic?: boolean; material?: string; materialType?: string
  keywords?: string; care?: string[]; variantOptions?: ProductVariant[]; relatedProducts?: Product[]
  gender?: JerseyAudience; jerseyVariantId?: string
}
export interface CartItem {
  basePrice?: number; printFee?: number; oldPrice?: number; printMode?: string
  id: string; name: string; price: number; quantity: number; productId?: string; slug?: string; image?: string
  size?: string; code?: string; jerseyType?: string; giftWrap?: boolean; giftWrapPrice?: number; giftCard?: boolean; recipientName?: string
  recipientEmail?: string; message?: string; giftDelivery?: GiftCardDelivery; gender?: JerseyAudience; jerseyVariantId?: string; printName?: string
  printNumber?: string; printType?: string; league?: string; variant?: string; personalization?: string
}
export interface CatalogFilters {
  audience?: string; type?: string; size?: string; brand?: string; min?: number; max?: number; sort?: string
}
export interface CatalogField { key: 'audience' | 'type' | 'size' | 'brand'; label: string; options: Choice[] }
export interface StoreRegion { name: string; coordinate: number[] }
export interface DirectoryStore extends StoreLocation { cityName: string; region?: StoreRegion }
export interface Pagination { page: number; limit: number; total: number; pages: number }
export interface ApiSuccess<T> { data: T; pagination?: Pagination }
export interface ApiError { error: { code: string; message: string } }
export interface StoreLocation {
  id: string; name: string; city: string; district: string; districtName: string; address: string; phone: string; hours: string
}
export interface Address { id: string; label: string; name: string; city: string; district: string; line: string; postalCode: string }
export interface UserProfile { name: string; email: string }
export interface GiftCardDelivery {
  sender: string; recipient: string; email: string; date: string; note: string
}
export interface ReturnRequest {
  id: string; reason: string; createdAt: number; status: 'requested' | 'cancelled'
}
export interface SupportMessage {
  id: string; subject: string; body: string; createdAt: number; read: boolean
}
export interface OrderCoupon { code: string; discount: number }
export interface Order {
  id: string; createdAt: number; total: number; items: CartItem[]; address?: Address
  shipping: 'standard' | 'express' | 'digital'; status: 'confirmed'; coupon?: OrderCoupon
}
export interface Review {
  id: string; uid: string; productSlug: string; author: string; text: string; rating: number; createdAt: number
}
export interface Breadcrumb { label: string; to?: RouteLocationRaw }
export interface Choice<T extends string | number = string> { label: string; value: T }
export interface JerseyPrint { mode: string; name: string; number: string | number; league?: string }
export interface CatalogList { items: Product[]; supplementary: Product[]; orderedSections?: Record<string, string[]> }
export interface CatalogLinks { ids: Record<string, string>; jerseys: Record<string, string>; images: Record<string, string> }
