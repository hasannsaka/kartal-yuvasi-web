<script setup lang="ts">
import type { Product } from '~/types/commerce'
import { computed, ref, watch } from 'vue'
import ProductCard from '../molecules/ProductCard.vue'
import { loadSearchCatalog } from '../../data/catalogSource'
import { useFavoritesStore } from '../../stores/favorites'

const favorites = useFavoritesStore()
const entries = ref<Product[]>([])
const status = ref('idle')
const visible = computed(() => entries.value.filter(product => favorites.codes.includes(product.code)))

watch(() => favorites.codes.length, async count => {
  if (count && status.value === 'idle') {
    status.value = 'loading'
    const products = await loadSearchCatalog()
    entries.value = products ?? []
    status.value = products ? 'ready' : 'error'
  }
}, { immediate: true })
</script>

<template>
  <p v-if="status === 'loading'" role="status">Favoriler yükleniyor…</p>
  <p v-else-if="status === 'error'" role="status">Favoriler yüklenemedi. Sayfayı yenileyebilirsin.</p>
  <ul v-else-if="visible.length" class="favorite-products">
    <li v-for="product in visible" :key="product.code">
      <ProductCard :product="product" listing />
      <button type="button" @click="favorites.toggle(product.code)">Favorilerden çıkar</button>
    </li>
  </ul>
  <p v-else>Henüz favori ürünün yok.</p>
</template>

<style scoped>
.favorite-products { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 190px), 1fr)); gap: 18px; padding: 0; list-style: none; }
.favorite-products li { display: flex; flex-direction: column; min-width: 0; max-width: 300px; }
.favorite-products button { min-height: 38px; border: 1px solid #ccc; background: white; }
</style>
