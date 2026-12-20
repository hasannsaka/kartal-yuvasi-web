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
const path = computed(() => '/products/' + encodeURIComponent(slug.value))
const [details, relatedRequest] = await Promise.all([
  useCatalogApi<Product | null>(path),
  useCatalogApi<Product[]>(() => path.value + '/related'),
])
const { data: result, error, status, refresh } = details
const { data: related, error: relatedError, status: relatedStatus, refresh: refreshRelated } = relatedRequest
const product = computed(() => result.value?.data)
if (import.meta.server && error.value?.statusCode === 404) {
  const event = useRequestEvent()
  if (event) setResponseStatus(event, 404)
}
const unavailable = computed(() => Boolean(error.value && error.value.statusCode !== 404))
const info = ref<InstanceType<typeof ProductDetailsInfo> | null>(null)
async function retry() {
  await Promise.all([refresh(), refreshRelated()])
}
useStoreSeo(() => product.value?.name ?? 'Ürün', () => product.value?.description ?? 'Spor giyim ve taraftar ürünleri kataloğu.', () => product.value?.image)

const breadcrumbs = computed(() => {
  const entry = product.value
  if (!entry) return [{ label: unavailable.value ? 'Ürün yüklenemedi' : 'Ürün bulunamadı' }]

  const category = catalogCategories.find(category => category.slug === (entry.navigationCategory ?? entry.category))
  const section = category && categorySections(category, true).find(section => section.slug === entry.sections[0])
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
    <p v-if="status === 'idle' || status === 'pending'" role="status">Ürün yükleniyor…</p>
    <template v-else-if="!error && product">
      <ProductOverview :key="product.id" :product="product" @size-guide="info?.showSizeGuide()">
        <template #information>
          <ProductDetailsInfo ref="info" :product="product" />
        </template>
      </ProductOverview>
      <section class="related-products market-content">
        <p v-if="relatedStatus === 'idle' || relatedStatus === 'pending'" role="status">Benzer ürünler yükleniyor…</p>
        <p v-else-if="relatedError" role="alert">Benzer ürünler yüklenemedi. <button type="button" @click="refreshRelated()">Tekrar dene</button></p>
        <ProductCarousel v-else-if="related?.data.length" title="Benzer ürünler" :products="related.data" />
        <p v-else>Gösterilecek benzer ürün bulunamadı.</p>
      </section>
      <ProductReviews :key="product.slug" :slug="product.slug" />
    </template>
    <section v-else class="product-not-found">
      <h1 :role="unavailable ? 'alert' : undefined">{{ unavailable ? 'Ürün yüklenemedi' : 'Ürün bulunamadı' }}</h1>
      <p v-if="unavailable"><button type="button" @click="retry()">Tekrar dene</button></p>
      <p v-else>Bu ürünü mağazada bulamadık.</p>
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
