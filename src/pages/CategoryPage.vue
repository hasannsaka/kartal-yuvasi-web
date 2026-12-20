<script setup lang="ts">
import { computed } from 'vue'
import MainTemplate from '../components/templates/MainTemplate.vue'
import CatalogListing from '../components/organisms/CatalogListing.vue'
import { catalogCategories, categoryLocation, categorySections } from '../data/categories'
import { getCatalogProducts } from '../data/catalog'
import { useCatalogListing } from '../composables/useCatalogListing'

const route = useRoute()

const category = computed(() => catalogCategories.find(entry => entry.slug === route.params.category))
const parent = computed(() => {
  const slug = category.value?.parent
  return slug ? catalogCategories.find(entry => entry.slug === slug) : undefined
})
const sections = computed(() => category.value ? categorySections(category.value) : [])
const section = computed(() => category.value && categorySections(category.value, true).find(entry => entry.slug === route.params.section))
const item = computed(() => section.value?.children?.find(entry => entry.slug === route.params.item))
const valid = computed(() =>
  Boolean(category.value && (!route.params.section || section.value) && (!route.params.item || item.value))
)
const title = computed(() => valid.value ? (item.value ?? section.value ?? category.value)?.text ?? 'Kategori bulunamadı' : 'Kategori bulunamadı')
const { data: response, error, status, refresh } = await useCatalogApi<Product[]>(() => '/categories/' + encodeURIComponent(String(route.params.category)) + '/products', { limit: 300 })
useStoreSeo(title)
import type { Product } from '~/types/commerce'

const source = computed(() => valid.value
  ? getCatalogProducts(String(route.params.category), section.value?.slug, item.value?.slug, { items: response.value?.data ?? [], supplementary: [] })
  : []
)
const { fields, filters, sort, products, visibleProducts, loadMore, updateFilters, clearFilters } = useCatalogListing(source)

const subcategories = computed(() => {
  if (!section.value) return sections.value
  return sections.value.find(entry => entry.slug === section.value?.slug)?.children ?? []
})
</script>

<template>
  <MainTemplate>
    <section class="catalog-page" :class="{ 'has-products': status === 'success' && source.length }">
      <nav class="breadcrumbs" aria-label="Sayfa yolu">
        <RouterLink to="/">Ana Sayfa</RouterLink>
        <RouterLink v-if="parent" :to="categoryLocation(parent.slug)">{{ parent.text }}</RouterLink>
        <template v-if="category && (section || !valid)">
          <RouterLink :to="categoryLocation(category.slug)">{{ category.text }}</RouterLink>
        </template>
        <RouterLink
          v-if="category && section && (item || !valid)"
          :to="categoryLocation(category.slug, section.slug)"
        >
          {{ section.text }}
        </RouterLink>
        <span aria-current="page">{{ title }}</span>
      </nav>

      <h1>{{ title }}</h1>

      <details v-if="category && valid && subcategories.length && !item" :key="route.path" class="subcategory-menu">
        <summary>Alt kategoriler</summary>
        <nav class="subcategories" aria-label="Alt kategoriler">
        <RouterLink
          v-for="entry in subcategories"
          :key="entry.slug"
          :to="section
            ? categoryLocation(category.slug, section.slug, entry.slug)
            : categoryLocation(category.slug, entry.slug)"
        >
          {{ entry.text }}
        </RouterLink>
        </nav>
      </details>

      <p v-if="status === 'idle' || status === 'pending'" role="status">Katalog yükleniyor…</p>
      <p v-else-if="error" role="alert">Katalog yüklenemedi. <button type="button" @click="refresh()">Tekrar dene</button></p>
      <CatalogListing v-else
        :key="route.path"
        :fields="fields"
        :filters="filters"
        :products="visibleProducts"
        :total="products.length"
        :sort="sort"
        :has-catalog="source.length > 0"
        inline-sort
        :empty-message="valid ? category?.emptyMessage ?? 'Bu kategoride ürün bulunamadı.' : 'Bu kategori bağlantısı geçerli değil.'"
        @update-filters="updateFilters"
        @clear-filters="clearFilters"
        @load-more="loadMore"
        @sort="updateFilters({ sort: $event })"
      >
        <template #empty-action>
          <a v-if="valid && category?.collectionUrl" :href="category.collectionUrl" target="_blank" rel="noopener">Resmî koleksiyonu görüntüle</a>
          <RouterLink v-else-if="category && (route.params.section || route.params.item)" :to="categoryLocation(category.slug)">
            {{ category.text }} kategorisine dön
          </RouterLink>
          <RouterLink v-else to="/">Ana sayfaya dön</RouterLink>
        </template>
      </CatalogListing>
    </section>
  </MainTemplate>
</template>

<style scoped>
.catalog-page {
  width: 100%;
  max-width: 1920px;
  min-height: 55vh;
  margin: 0 auto;
  padding: 24px var(--storefront-gutter) 64px;
}

.breadcrumbs {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 8px;
  font-size: 13px;
  color: #555;
}

.breadcrumbs a {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.breadcrumbs > :not(:first-child)::before {
  content: '/';
  margin-inline-end: 8px;
  color: #777;
}

h1 {
  margin: 14px 0 12px;
  font-size: clamp(21px, 2.15vw, 30px);
  font-weight: var(--font-weight-semibold);
  line-height: 1.2;
  text-transform: uppercase;
  overflow-wrap: anywhere;
  scroll-margin-top: calc(var(--header-top-height) + var(--header-main-height) + 12px);
}

.subcategories {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
}


.subcategories a {
  display: flex;
  align-items: center;
  min-height: 32px;
  padding: 5px 10px;
  border: 1px solid #ddd;
  font-size: 13px;
}

.subcategories a:hover {
  border-color: var(--color-black);
}

.subcategory-menu { margin-bottom: 14px; }
.subcategory-menu summary { width: fit-content; padding-block: 4px; cursor: pointer; }
.subcategory-menu .subcategories { margin-bottom: 0; margin-top: 6px; }

.catalog-page :deep(.catalog-more button) {
  width: 100%;
}

@media (min-width: 900px) {
  .has-products { position: relative; }
  .has-products h1 { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
  .has-products .breadcrumbs { margin-bottom: 76px; }
  .has-products .subcategory-menu { position: absolute; inset: 19px var(--storefront-gutter) auto auto; z-index: 2; text-align: end; }
  .has-products .subcategory-menu summary { margin-inline-start: auto; padding: 5px 9px; color: #555; font-size: 13px; background: white; }
  .has-products .subcategories { justify-content: end; padding: 8px; background: white; border: 1px solid #ddd; }
  .has-products :deep(.catalog-toolbar) { border-bottom: 0; }
  .has-products :deep(.sort-buttons button) { font-size: 14px; }
}

@media (max-width: 600px) {
  .catalog-page { position: relative; padding-top: 24px; }
  .breadcrumbs { display: none; }
  h1 { margin: 0 42px 24px 8px; font-size: 21px; font-weight: 700; }
  .subcategory-menu:not([open]) { margin-bottom: 0; }
  .subcategory-menu summary {
    position: absolute; inset: 15px var(--storefront-gutter) auto auto;
    display: grid; place-items: center; width: 44px; height: 44px; list-style: none; font-size: 0;
  }
  .subcategory-menu summary::-webkit-details-marker { display: none; }
  .subcategory-menu summary::before { content: '+'; font-size: 19px; }
  .subcategory-menu[open] summary::before { content: '−'; }
  .catalog-page :deep(.catalog-toolbar) { min-height: 52px; padding-inline-start: 10px; border-bottom: 0; }
  .catalog-page :deep(.product-card--listing .product-info) { padding: 20px 16px 12px; }
  .subcategories {
    flex-wrap: nowrap;
    overflow-x: auto;
    padding-bottom: 4px;
    scrollbar-width: thin;
  }

  .subcategories a {
    flex: none;
    white-space: nowrap;
  }
}
</style>
