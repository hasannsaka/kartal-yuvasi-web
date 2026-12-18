<script setup lang="ts">
import type { PropType } from 'vue'
import type { PrintPreview, Product } from '~/types/commerce'
import { computed, ref, watch } from 'vue'
import JerseyPrintPreview from '../molecules/JerseyPrintPreview.vue'
import { jerseyVariants } from '../../data/jerseyVariants'

const props = defineProps({
  product: { type: Object as PropType<Product>, required: true },
  print: Object as PropType<PrintPreview>
})

const images = computed(() => {
  const { image, secondImage, additionalImages = [], jerseyVariantId } = props.product
  // Forma kartı ve baskı önizlemesi ayrı görseller kullanır. Arşiv, detay galerisinin tam sırasını taşır.
  const sources = jerseyVariantId && additionalImages.length ? additionalImages : [image, secondImage, ...additionalImages]
  return [...new Set(sources.filter((source): source is string => Boolean(source)))].map((source, index) => ({
    source,
    label: index === 0 ? 'Ana ürün görseli' : 'Alternatif ürün görseli'
  }))
})
const selectedIndex = ref(0)
const previewing = ref(false)
const backPreview = computed(() => {
  const variant = jerseyVariants.find(entry => entry.id === props.product.jerseyVariantId)
  return props.product.gender === 'Çocuk' ? variant?.childBack : variant?.back
})
const zoom = ref<HTMLDialogElement | null>(null)
const zoomOpen = ref(false)
const showPrint = computed(() => Boolean(previewing.value && props.print?.active && backPreview.value))
const image = computed(() => showPrint.value ? { source: backPreview.value, label: 'Baskı önizlemesi' } : images.value[selectedIndex.value])
const zoomImage = computed(() => (!showPrint.value && selectedIndex.value === 0 && props.product.zoomImage) || image.value?.source)
const imageAlt = computed(() =>
  props.product.name + ' · ' + (image.value?.label ?? '')
)

watch(() => [props.print?.active, props.print?.name, props.print?.number], ([active]) => {
  previewing.value = Boolean(active && backPreview.value)
})

function showPhoto(index: number) {
  selectedIndex.value = index
  previewing.value = false
}

function openZoom() {
  zoomOpen.value = true
  zoom.value?.showModal()
}
</script>

<template>
  <section class="product-gallery" aria-label="Ürün görselleri">
    <div v-if="images.length > 1 || (print?.active && backPreview)" class="thumbnails" aria-label="Görsel seçenekleri">
      <button
        v-for="(entry, index) in images"
        :key="entry.source"
        type="button"
        :aria-label="entry.label + ' · Görsel ' + (index + 1)"
        :aria-pressed="!showPrint && selectedIndex === index"
        @click="showPhoto(index)"
      >
        <img :src="entry.source" alt="" loading="lazy" decoding="async" />
      </button>
      <button v-if="print?.active && backPreview" type="button" aria-label="Baskı önizlemesi" :aria-pressed="showPrint" @click="previewing = true">
        <img :src="backPreview" alt="" loading="lazy" decoding="async" />
      </button>
    </div>

    <button
      v-if="image"
      type="button"
      class="gallery-image"
      aria-label="Ürün görselini büyüt"
      @click="openZoom"
    >
      <img :src="image.source" :alt="imageAlt" fetchpriority="high" decoding="async" />
      <JerseyPrintPreview
        v-if="showPrint"
        :print-name="print?.name"
        :print-number="print?.number"
        :white="product.jerseyVariantId === 'third'"
      />
      <span class="zoom-label">Büyüt</span>
    </button>
    <div v-else class="gallery-empty">
      <span>Görsel bekleniyor</span>
      <strong v-if="print?.active">{{ print?.name }} {{ print?.number }}</strong>
    </div>

    <dialog v-if="image" ref="zoom" class="gallery-dialog" aria-label="Büyük ürün görseli" @click.self="zoom?.close()" @close="zoomOpen = false">
      <button type="button" class="zoom-close" aria-label="Büyük görseli kapat" @click="zoom?.close()">×</button>
      <div v-if="zoomOpen" class="zoom-stage" :class="{ 'zoom-print': showPrint }">
        <img :src="zoomImage" :alt="imageAlt" />
        <JerseyPrintPreview v-if="showPrint" :print-name="print?.name" :print-number="print?.number" :white="product.jerseyVariantId === 'third'" />
      </div>
    </dialog>
  </section>
</template>

<style scoped>
.product-gallery {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: start;
  gap: 20px;
  min-width: 0;
}

.product-gallery:has(.thumbnails) {
  grid-template-columns: clamp(54px, 6.1vw, 88px) minmax(0, 1fr);
}

.thumbnails {
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-height: min(56vw, 700px);
  overflow-y: auto;
  scrollbar-width: thin;
}

.thumbnails button,
.gallery-image {
  padding: 0;
  border: 0;
  background: #f4f4f4;
}

.thumbnails button {
  flex: none;
  aspect-ratio: 5 / 6;
  border: 1px solid transparent;
}

.thumbnails button[aria-pressed='true'] {
  border-color: var(--color-black);
}

.thumbnails img,
.gallery-image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  mix-blend-mode: multiply;
}

.gallery-image,
.gallery-empty {
  position: relative;
  width: 100%;
  aspect-ratio: 5 / 6;
  min-width: 0;
  background: #f4f4f4;
}

.gallery-image {
  display: block;
  cursor: zoom-in;
  container-type: inline-size;
}

.gallery-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: #555;
}

.zoom-label {
  position: absolute;
  inset: auto 10px 10px auto;
  padding: 8px 12px;
  background: var(--color-white);
  color: var(--color-black);
  font-size: 13px;
}

.gallery-dialog {
  width: min(900px, calc(100% - 20px));
  max-height: calc(100dvh - 20px);
  border: 0;
  padding: 0;
  background: #f1f1f1;
}

.gallery-dialog::backdrop {
  background: rgb(0 0 0 / 75%);
}

.zoom-stage {
  position: relative;
  margin: auto;
  container-type: inline-size;
}
.zoom-stage.zoom-print { width: min(100%, calc((100dvh - 20px) * 5 / 6)); }

.gallery-dialog img {
  width: 100%;
  height: min(880px, calc(100dvh - 20px));
  max-height: calc(100dvh - 20px);
  display: block;
  object-fit: contain;
}
.zoom-print img { height: auto; }

.zoom-close {
  position: absolute;
  z-index: 1;
  top: 10px;
  right: 10px;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 1px solid #ddd;
  background: white;
  color: black;
  font-size: 26px;
}

@media (max-width: 768px) {
  .product-gallery:has(.thumbnails) {
    grid-template-columns: minmax(0, 1fr);
    gap: 10px;
  }

  .thumbnails {
    grid-row: 2;
    flex-direction: row;
    max-height: none;
    overflow: auto hidden;
    padding-inline: var(--detail-gutter);
    padding-bottom: 4px;
  }

  .thumbnails button {
    width: 58px;
  }
}
</style>
