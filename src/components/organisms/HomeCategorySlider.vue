<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import CampaignCard from '../molecules/CampaignCard.vue'
import BaseIcon from '../atoms/BaseIcon.vue'
import { categoryTiles } from '../../data/homeCollections'
import { useHorizontalDrag } from '../../composables/useHorizontalDrag'

const track = ref<HTMLElement | null>(null)
const atStart = ref(true)
const atEnd = ref(false)
const drag = useHorizontalDrag({ onRelease: settleDrag })
let observer: ResizeObserver | undefined

function updateControls() {
  if (!track.value) return
  const { scrollLeft, scrollWidth, clientWidth } = track.value
  atStart.value = scrollLeft < 1
  atEnd.value = scrollLeft + clientWidth >= scrollWidth - 2
}

function settleDrag(distance: number, cancelled: boolean, start: number) {
  const step = categoryStep()
  if (!step) return
  const steps = !cancelled && Math.abs(distance) >= 28
    ? Math.sign(distance) * Math.max(1, Math.round(Math.abs(distance) / step))
    : 0
  scrollToStep(Math.round(start / step) + steps)
}

function categoryStep() {
  const first = track.value?.children[0]
  const second = track.value?.children[1]
  return first instanceof HTMLElement && second instanceof HTMLElement ? second.offsetLeft - first.offsetLeft : 0
}

function scrollToStep(index: number) {
  const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
  track.value?.scrollTo({ left: index * categoryStep(), behavior })
}

function move(direction: number) {
  const step = categoryStep()
  if (step && track.value) scrollToStep(Math.round(track.value.scrollLeft / step) + direction)
}

onMounted(() => {
  if (!track.value) return
  observer = new ResizeObserver(updateControls)
  observer.observe(track.value)
  updateControls()
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <section class="category-slider" aria-label="Kategoriler">
    <div ref="track" class="category-track" v-on="drag.listeners" @click.capture="drag.stopDragClick" @scroll.passive="updateControls">
      <CampaignCard v-for="tile in categoryTiles" :key="tile.id" :campaign="tile" />
    </div>
    <button class="category-arrow previous" type="button" :disabled="atStart" aria-label="Önceki kategori" @click="move(-1)"><BaseIcon name="chevron-left" :size="24" /></button>
    <button class="category-arrow next" type="button" :disabled="atEnd" aria-label="Sonraki kategori" @click="move(1)"><BaseIcon name="chevron-right" :size="24" /></button>
  </section>
</template>

<style scoped>
.category-slider {
  position: relative;
  max-width: 1536px;
  margin: 0 auto 24px;
  padding: 0 10px;
}

.category-arrow {
  position: absolute;
  top: 50%;
  z-index: 1;
  transform: translateY(-50%);
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border: 0;
  background: #fffffff0;
  border-radius: 50%;
  color: #222;
  box-shadow: 0 1px 8px #0002;
}
.category-arrow.previous { left: 18px; }
.category-arrow.next { right: 18px; }
.category-arrow:disabled { opacity: .4; cursor: default; }

.category-track {
  position: relative;
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: calc((100% - 40px) / 3);
  gap: 20px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
}
.category-track > a { scroll-snap-align: start; }
.category-track::-webkit-scrollbar { display: none; }
.category-track.is-dragging { scroll-snap-type: none; cursor: grabbing; user-select: none; }
.category-track.is-dragging > a { cursor: grabbing; }
@media (hover: hover) and (pointer: fine) { .category-track > a { cursor: grab; } }
.category-track :deep(img) { aspect-ratio: 487 / 800; object-fit: contain; }
@media (max-width: 768px) {
  .category-slider { padding: 0 20px; }
  .category-track { grid-auto-columns: 100%; gap: 14px; }
  .category-arrow.previous { left: 24px; }
  .category-arrow.next { right: 24px; }
}
</style>
