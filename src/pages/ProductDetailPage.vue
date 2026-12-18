<script setup lang="ts">
import { setResponseStatus } from 'h3'
import ProductCarousel from '../components/organisms/ProductCarousel.vue'
import { computed, ref } from 'vue'
import ProductDetailTemplate from '../components/templates/ProductDetailTemplate.vue'
import ProductOverview from '../components/organisms/ProductOverview.vue'
import ProductDetailsInfo from '../components/organisms/ProductDetailsInfo.vue'
import { catalogCategories, categoryLocation, categorySections, slugify } from '../data/categories'
import type { Product, Breadcrumb } from '~/types/commerce'
import ProductReviews from '../components/organisms/ProductReviews.vue'

const route = useRoute()
const slug = computed(() => Array.isArray(route.params.slug) ? route.params.slug.join('/') : String(route.params.slug || ''))
const { data: result, error, status } = await useCatalogApi<Product>(() => '/products/' + encodeURIComponent(slug.value))
const product = computed(() => result.value?.data)
if (import.meta.server && error.value?.statusCode === 404) {
  const event = useRequestEvent()
  if (event) setResponseStatus(event, 404)
}
const { data: related, error: relatedError, status: relatedStatus } = await useCatalogApi<Product[]>(() => '/products/' + encodeURIComponent(slug.value) + '/related')
const unavailable = computed(() => Boolean(error.value && error.value.statusCode !== 404))
const info = ref<InstanceType<typeof ProductDetailsInfo> | null>(null)
useStoreSeo(() => product.value?.name ?? 'Ürün', () => product.value?.description ?? 'Kartal Atölye ürün kataloğu.', () => product.value?.image)

const breadcrumbs = computed(() => {
  const entry = product.value
  if (!entry) return [{ label: unavailable.value ? 'Ürün yüklenemedi' : 'Ürün bulunamadı' }]

  const category = catalogCategories.find(category => category.slug === (entry.navigationCategory ?? entry.category))
  const section = category && categorySections(category).find(section => section.slug === entry.sections[0])
  const type = section?.children?.find(child => child.slug === slugify(entry.type))
  const links: Breadcrumb[] = [{ label: entry.detailName || entry.name }]

  if (type && category && section) links.unshift({ label: type.text, to: categoryLocation(category.slug, section.slug, type.slug) })
  if (section && category) links.unshift({ label: section.text, to: categoryLocation(category.slug, section.slug) })
  if (category) links.unshift({ label: category.text, to: categoryLocation(category.slug) })
  return links
})
</script>

<template>
  <ProductDetailTemplate :breadcrumbs="breadcrumbs">
    <p v-if="status === 'pending'" role="status">Ürün yükleniyor…</p>
    <template v-else-if="product">
      <ProductOverview :key="product.id" :product="product" @size-guide="info?.showSizeGuide()">
        <template #information>
          <ProductDetailsInfo ref="info" :product="product" />
        </template>
      </ProductOverview>
      <section class="related-products market-content">
        <p v-if="relatedStatus === 'pending'" role="status">Benzer ürünler yükleniyor…</p>
        <p v-else-if="relatedError" role="status">Benzer ürünler yüklenemedi.</p>
        <ProductCarousel v-else-if="related?.data.length" title="Benzer ürünler" :products="related.data" />
      </section>
      <ProductReviews :key="product.slug" :slug="product.slug" />
    </template>
    <section v-else class="product-not-found">
      <h1>{{ unavailable ? 'Ürün yüklenemedi' : 'Ürün bulunamadı' }}</h1>
      <p>{{ unavailable ? 'Lütfen sayfayı yenileyin.' : 'Bu adrese ait bir ürün yerel katalogda bulunmuyor.' }}</p>
      <RouterLink to="/">Ana sayfaya dön</RouterLink>
    </section>

  </ProductDetailTemplate>
</template>

<style scoped>
.product-not-found {
  padding: 36px 16px;
  background: var(--color-gray-100);
  text-align: center;
}

.product-not-found h1 {
  margin-top: 0;
}

.product-not-found a {
  display: inline-block;
  padding: 10px 14px;
  border: 1px solid var(--color-black);
  background: var(--color-white);
}
</style>
