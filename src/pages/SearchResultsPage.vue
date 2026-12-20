<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import BaseIcon from '../components/atoms/BaseIcon.vue'
import BaseInput from '../components/atoms/BaseInput.vue'
import CatalogListing from '../components/organisms/CatalogListing.vue'
import MainTemplate from '../components/templates/MainTemplate.vue'
import { useCatalogListing } from '../composables/useCatalogListing'
import type { Product } from '~/types/commerce'
import { readSearchQuery, searchLocation } from '../data/searchRoutes'

const route = useRoute()
const router = useRouter()
const query = computed(() => readSearchQuery(route.query.q))
const allCollections = computed(() => route.query.kapsam === 'tumu')
const searchText = ref(query.value)
const { data: response, error, status, refresh } = await useCatalogApi<Product[]>(() => query.value ? '/search' : '/products', () => ({ q: query.value, limit: query.value ? 300 : 1, scope: allCollections.value ? 'all' : 'shop' }))
const source = computed(() => query.value ? response.value?.data ?? [] : [])
const state = computed(() => !query.value ? 'idle' : status.value === 'idle' || status.value === 'pending' ? 'loading' : error.value ? 'error' : 'ready')
const { fields, filters, sort, products, visibleProducts, loadMore, updateFilters, clearFilters } =
  useCatalogListing(source, ['q', 'kapsam'])
useStoreSeo(() => query.value ? query.value + ' için arama' : 'Ürün ara')
watch(query, term => { searchText.value = term })

function submit() {
  const term = readSearchQuery(searchText.value)
  if (term) router.push(searchLocation(term))
}

function setScope() {
  router.replace({ ...searchLocation(query.value), query: { q: query.value, kapsam: allCollections.value ? undefined : 'tumu' } })
}
</script>

<template>
  <MainTemplate :compact="state === 'ready' && !source.length">
    <section class="search-results-page" :class="{ 'zero-results': state === 'ready' && !source.length }">
      <p v-if="state === 'loading'" class="search-progress" role="status">Ürünler aranıyor…</p>

      <CatalogListing
        v-else-if="state === 'ready' && source.length"
        :key="query"
        :fields="fields"
        :filters="filters"
        :products="visibleProducts"
        :total="products.length"
        :sort="sort"
        has-catalog
        inline-sort
        default-sort-label="İlgililik"
        @update-filters="updateFilters"
        @clear-filters="clearFilters"
        @load-more="loadMore"
        @sort="updateFilters({ sort: $event })"
      >
        <template #caption>
          <h1 class="search-result-heading"><strong>{{ query }}</strong> için {{ products.length }} sonuç</h1>
          <button type="button" class="scope-toggle" :aria-pressed="allCollections" @click="setScope">{{ allCollections ? 'Ana mağaza sonuçlarına dön' : 'Tüm koleksiyonlarda ara' }}</button>
        </template>
      </CatalogListing>

      <div v-else-if="state === 'ready'" class="search-empty-result">
        <BaseIcon name="folder-search" :size="76" />
        <h1>Sonuç Bulunamadı!</h1>
        <button v-if="!allCollections" type="button" class="scope-toggle" @click="setScope">Tüm koleksiyonlarda ara</button>
      </div>

      <div v-else class="search-empty">
        <h1 v-if="state === 'error'" role="alert">Arama sonuçları yüklenemedi</h1>
        <h1 v-else>Ürün ara</h1>
        <p v-if="state === 'error'"><button type="button" class="scope-toggle" @click="refresh()">Tekrar dene</button></p>
        <form class="empty-search-form" role="search" aria-label="Yeni arama" @submit.prevent="submit">
          <BaseInput v-model="searchText" type="search" aria-label="Arama terimi" placeholder="Ara" />
          <button type="submit" aria-label="Ara"><BaseIcon name="search" :size="22" /></button>
        </form>
      </div>
    </section>
  </MainTemplate>
</template>

<style scoped>
.search-results-page {
  width: 100%;
  max-width: 1920px;
  min-height: 55vh;
  margin: 0 auto;
  padding: 42px var(--storefront-gutter) 64px;
}
.zero-results { max-width: none; min-height: auto; padding: 20px 0 0; }
.search-empty-result {
  display: grid;
  justify-items: center;
  align-content: center;
  gap: 12px;
  min-height: 236px;
  padding: 24px;
  background: #eee;
}
.search-empty-result h1 { margin: 0; font-size: 15px; }
.search-result-heading {
  margin: 0;
  color: #252525;
  font-size: 15px;
  font-weight: 400;
  overflow-wrap: anywhere;
}
.scope-toggle { display: inline-block; padding: 4px 0; border: 0; background: transparent; color: #555; font-size: 13px; text-decoration: underline; text-underline-offset: 3px; }
.search-progress { padding: 22px 0; }
.search-empty { max-width: 620px; margin: clamp(22px, 8vw, 90px) auto 0; text-align: center; }
.search-empty h1 { margin: 0 0 16px; font-size: clamp(19px, 2.2vw, 26px); overflow-wrap: anywhere; }
.empty-search-form { display: flex; align-items: stretch; width: min(100%, 420px); margin: 0 auto; }
.empty-search-form :deep(input) { flex: 1; min-width: 0; padding-inline: 12px; }
.empty-search-form button { display: grid; place-items: center; width: 48px; border: 0; background: #222529; color: #fff; }
@media (max-width: 768px) {
  .search-results-page { padding-top: 16px; }
  .search-results-page.zero-results { padding-top: 20px; }
  .search-empty-result { align-content: start; gap: 8px; padding-block: 62px 16px; }
}
</style>
