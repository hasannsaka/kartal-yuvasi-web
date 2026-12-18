<script setup lang="ts">
import type { PropType } from 'vue'
import type { Product } from '~/types/commerce'
import { computed, ref } from 'vue'
import ProductPrice from '../atoms/ProductPrice.vue'
import { productLocation } from '../../data/productRoutes'

const props = defineProps({
  product: {
    type: Object as PropType<Product>,
    required: true
  },
  listing: Boolean
})

const hoverRequested = ref(false)
const hoverReady = ref(false)
const hoverSource = computed(() => {
  const source = props.product.hoverImage ?? props.product.secondImage
  return source === props.product.image ? undefined : source
})

function requestHover(event: PointerEvent) {
  if (event.pointerType === 'mouse') hoverRequested.value = true
}
</script>

<template>
  <RouterLink
    :to="productLocation(product)"
    class="product-card"
    :class="{ 'product-card--listing': listing }"
    @pointerenter="requestHover"
  >

    <div class="product-image">

      <img
        v-if="product.image"
        :src="product.image"
        alt=""
        loading="lazy"
        decoding="async"
      />
      <span v-else class="missing-image">Görsel bekleniyor</span>

      <img
        v-if="hoverRequested && hoverSource"
        :src="hoverSource"
        alt=""
        class="second-image"
        :class="{ 'is-ready': hoverReady }"
        decoding="async"
        @load="hoverReady = true"
      />

    </div>

    <div class="product-info">

      <div class="product-name" :title="product.name">
        {{ (listing && product.listingName) || product.name }}
      </div>

      <ProductPrice
        :price="product.price"
        :old-price="product.oldPrice"
        :price-from="product.priceFrom"
      />

      <div v-if="listing && product.isNew" class="product-labels">
        <span v-if="product.isNew" class="new-label">Yeni</span>
      </div>

    </div>

  </RouterLink>
</template>

<style scoped>
.product-card {
  display: block;
  width: 100%;
  min-width: 0;
  border: none;
  padding: 0;
  background: transparent;
  text-align: left;
  color: black;
  font-family: inherit;
  cursor: pointer;
}

.product-image {
  position: relative;
  width: 100%;
  aspect-ratio: 5 / 6;
  overflow: hidden;
  background: #f5f5f5;
}

.product-image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
  mix-blend-mode: multiply;
}

.product-card--listing .product-image { background: var(--color-white); }

.missing-image {
  display: grid;
  place-items: center;
  height: 100%;
  padding: 8px;
  color: #555;
  text-align: center;
  font-size: 13px;
}

.second-image {
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity var(--transition-fast) ease;
}

@media (hover: hover) and (pointer: fine) {
  .product-card:hover .second-image.is-ready {
    opacity: 1;
  }
  .product-card:hover .product-image:has(.second-image.is-ready) img:first-child {
    visibility: hidden;
  }
}

@media (prefers-reduced-motion: reduce) {
  .second-image {
    transition: none;
  }
}

.product-info {
  background: var(--color-surface);
  padding: 24px 16px;
}

.product-name {
  color: #252939;
  font-size: 14px;
  margin-bottom: 8px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.product-card--listing {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.product-card--listing .product-info {
  flex: 1;
  width: 100%;
  padding: 20px 16px;
}

.product-card--listing .product-name {
  margin-bottom: 4px;
  font-size: 15px;
  white-space: normal;
  overflow-wrap: anywhere;
  line-height: 1.35;
}

.product-card--listing :deep(.prices) {
  font-size: 18px;
  line-height: 1.45;
}

.product-card--listing :deep(.discount) {
  display: inline-block;
  margin-top: 6px;
  font-size: 13px;
}

.product-labels {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 12px;
  margin-top: 16px;
  color: #555;
  font-size: 13px;
}

.new-label {
  color: #222529;
}

@media (max-width: 600px) {
  .product-card--listing .product-info {
    padding: 10px;
  }

  .product-card--listing .product-name {
    font-size: var(--text-nav);
    white-space: nowrap;
  }

  .product-card--listing :deep(.prices) {
    font-size: 16px;
  }
}
</style>
