<script setup lang="ts">
import type { PropType } from 'vue'
import type { Product } from '~/types/commerce'
import { ref, computed } from 'vue'
import { useHorizontalDrag } from '../../composables/useHorizontalDrag'
import ProductCard from '../molecules/ProductCard.vue'

const props = defineProps({
  title: String,
  products: {
    type: Array as PropType<Product[]>,
    default: () => []
  }
})

const currentIndex = ref(0)
const offset = ref(0)
const drag = useHorizontalDrag({ touch: true, onMove: dragProducts, onRelease: settleDrag })

const orderedProducts = computed(() => {
  return [
    ...props.products.slice(currentIndex.value),
    ...props.products.slice(0, currentIndex.value)
  ]
})
const previousProduct = computed(() => orderedProducts.value.at(-1))

function dragProducts(track: HTMLElement, distance: number) {
  const card = track.querySelector('.product-card')
  if (!card || props.products.length < 2) return
  const limit = card.getBoundingClientRect().width
  offset.value = Math.max(-limit, Math.min(limit, -distance))
}

function settleDrag(distance: number, cancelled: boolean) {
  offset.value = 0
  if (cancelled || Math.abs(distance) < 28) return
  if (distance > 0) next()
  else prev()
}

function next() {
  if (!props.products.length) return

  currentIndex.value =
    (currentIndex.value + 1) % props.products.length
}

function prev() {
  if (!props.products.length) return

  currentIndex.value =
    (currentIndex.value - 1 + props.products.length)
    % props.products.length
}
</script>

<template>
  <section class="product-section">

    <h2>{{ title }}</h2>

    <div class="carousel">

      <div class="product-list" v-on="drag.listeners" @click.capture="drag.stopDragClick">
        <div class="product-strip" :style="{ transform: offset ? `translateX(${offset}px)` : undefined }">
          <ProductCard
            v-for="product in orderedProducts"
            :key="product.id"
            :product="product"
          />
          <div v-if="offset > 0 && previousProduct" class="previous-card" inert>
            <ProductCard :product="previousProduct" />
          </div>
        </div>
      </div>

      <button
        type="button"
        class="arrow prev"
        aria-label="Önceki ürün"
        @click="prev"
      >
        ←
      </button>

      <button
        type="button"
        class="arrow next"
        aria-label="Sonraki ürün"
        @click="next"
      >
        →
      </button>

    </div>

  </section>
</template>

<style scoped>
.product-section {
  width: 100%;
  max-width: 1536px;
  margin: 0 auto;
  padding: 20px 16px 60px;
}

h2 {
  font-size: var(--text-section-title);
  font-weight: var(--font-weight-semibold);
  line-height: var(--line-section-title);
  margin: 0 0 26px;
}

.carousel {
  position: relative;
}

.product-list {
  overflow: hidden;
  touch-action: pan-y pinch-zoom;
}

.product-strip {
  --card-gap: 20px;
  --card-size: calc((100% - 80px) / 5);
  position: relative;
  display: flex;
  align-items: flex-start;
  gap: var(--card-gap);
}

.product-strip > .product-card { flex: 0 0 var(--card-size); }
.product-strip > .product-card:nth-child(n + 6) { display: none; }
.is-dragging .product-strip > .product-card:nth-child(6) { display: block; }
.previous-card {
  position: absolute;
  top: 0;
  inset-inline-end: calc(100% + var(--card-gap));
  width: var(--card-size);
}

.product-list.is-dragging, .product-list.is-dragging :deep(.product-card) { cursor: grabbing; user-select: none; }
@media (hover: hover) and (pointer: fine) { .product-list :deep(.product-card) { cursor: grab; } }

.arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 50px;
  height: 50px;
  background: rgba(255, 255, 255, 0.65);
  border: 1px solid black;
  font-size: 28px;
  color: black;
  cursor: pointer;
  z-index: 2;
}

.arrow:hover {
  background: white;
}

.prev {
  left: 0;
}

.next {
  right: 0;
}

@media (max-width: 1000px) {
  .product-strip { --card-size: calc((100% - 40px) / 3); }
  .product-strip > .product-card:nth-child(n + 4), .is-dragging .product-strip > .product-card:nth-child(6) { display: none; }
  .is-dragging .product-strip > .product-card:nth-child(4) { display: block; }
}

@media (max-width: 600px) {
  .product-strip { --card-gap: 12px; --card-size: calc((100% - 12px) / 2); }
  .product-strip > .product-card:nth-child(n + 3), .is-dragging .product-strip > .product-card:nth-child(4) { display: none; }
  .is-dragging .product-strip > .product-card:nth-child(3) { display: block; }

  .arrow {
    width: 35px;
    height: 35px;
  }
}
</style>
