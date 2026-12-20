<script setup lang="ts">
import { ref, watch } from 'vue'
import { useCatalogStore } from '../../stores/catalog'
import ProductPrice from '../atoms/ProductPrice.vue'

const catalog = useCatalogStore()
const panel = ref<HTMLDialogElement>()
const route = useRoute()
watch(() => route.fullPath, () => catalog.closePreview())
watch(() => catalog.preview, item => {
  if (item && panel.value && !panel.value.open) panel.value.showModal()
  else if (!item) panel.value?.close()
})
</script>

<template>
  <dialog ref="panel" class="market-dialog" aria-labelledby="preview-title" @close="catalog.closePreview()">
    <article v-if="catalog.preview" class="preview">
      <img v-if="catalog.preview.image" :src="catalog.preview.image" :alt="catalog.preview.name">
      <span v-else class="preview-placeholder">Görsel bekleniyor</span>
      <div>
        <h2 id="preview-title">{{ catalog.preview.name }}</h2>
        <p>{{ catalog.preview.description }}</p>
        <ProductPrice :price="catalog.preview.price" :old-price="catalog.preview.oldPrice" :price-from="catalog.preview.priceFrom" />
        <div class="market-stack">
          <NuxtLink class="market-button" :to="'/urunler/' + catalog.preview.slug">Ürün detayına git</NuxtLink>
          <button class="market-button market-button--secondary" type="button" @click="catalog.closePreview">Kapat</button>
        </div>
      </div>
    </article>
  </dialog>
</template>

<style scoped>
.preview { display: grid; grid-template-columns: minmax(100px, 42%) 1fr; gap: 14px; }
.preview img { width: 100%; }
.preview-placeholder { display: grid; place-items: center; min-height: 100px; padding: 12px; background: #f4f4f4; }
@media (max-width: 500px) { .preview { grid-template-columns: 1fr; }.preview img { max-height: 220px; object-fit: contain; } }
</style>
