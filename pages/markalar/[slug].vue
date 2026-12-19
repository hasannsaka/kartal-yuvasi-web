<script setup lang="ts">
import { setResponseStatus } from 'h3'
import type { Brand, Product } from '~/types/commerce'
import CatalogListing from '~/src/components/organisms/CatalogListing.vue'
import { useCatalogListing } from '~/src/composables/useCatalogListing'
const route = useRoute()
const path = computed(() => '/brands/' + encodeURIComponent(String(route.params.slug)))
const { data: brand, error: brandError } = await useCatalogApi<Brand>(path)
const { data, error, status } = await useCatalogApi<Product[]>(() => path.value + '/products', { limit: 200 })
if (import.meta.server && brandError.value?.statusCode === 404) {
  const event = useRequestEvent()
  if (event) setResponseStatus(event, 404)
}
const source = computed(() => data.value?.data ?? [])
const { fields, filters, sort, products, visibleProducts, loadMore, updateFilters, clearFilters } = useCatalogListing(source)
useStoreSeo(() => brand.value?.data.name ?? 'Marka', () => brand.value?.data.description ?? 'Spor giyim markası')
</script>

<template>
  <NuxtLayout>
    <section class="market-content">
      <h1>{{ brand?.data.name ?? 'Marka' }}</h1>
      <p v-if="status === 'pending'" role="status">Ürünler yükleniyor…</p>
      <p v-else-if="brandError?.statusCode === 404" role="status">Marka bulunamadı.</p>
      <p v-else-if="error" role="alert">Marka ürünleri yüklenemedi.</p>
      <CatalogListing v-else :fields="fields" :filters="filters" :sort="sort" :products="visibleProducts" :total="products.length"
        :has-catalog="source.length > 0" empty-message="Bu markaya ait ürün bulunamadı." inline-sort
        @update-filters="updateFilters" @clear-filters="clearFilters" @load-more="loadMore" @sort="updateFilters({ sort: $event })" />
    </section>
  </NuxtLayout>
</template>
