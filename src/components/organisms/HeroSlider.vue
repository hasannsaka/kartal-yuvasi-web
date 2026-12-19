<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import SliderControls from '../molecules/SliderControls.vue'
import fallbackBanners from '../../../server-api/data/banners.json' with { type: 'json' }
import { useHorizontalDrag } from '../../composables/useHorizontalDrag'
import type { Banner } from '~/types/commerce'
const props = defineProps<{ slides?: Banner[] }>()
const banners = computed(() => props.slides?.length ? props.slides : fallbackBanners)

const currentIndex = ref(0)
const visited = ref(new Set([0]))
const offset = ref(0)
const drag = useHorizontalDrag({ touch: true, onMove: dragSlide, onRelease: settleDrag })

let timer: ReturnType<typeof setInterval> | undefined
const reducedMotion = import.meta.client ? window.matchMedia('(prefers-reduced-motion: reduce)') : undefined

function nextSlide() {
  showSlide((currentIndex.value + 1) % banners.value.length)
}

function prevSlide() {
  showSlide((currentIndex.value - 1 + banners.value.length) % banners.value.length)
}

function showSlide(index: number) {
  visited.value.add(index)
  visited.value.add((index + 1) % banners.value.length)
  currentIndex.value = index
}

function startSlider() {
  stopSlider()
  if (!reducedMotion?.matches && !document.hidden) timer = setInterval(nextSlide, 5000)
}

function stopSlider() {
  clearInterval(timer)
  timer = undefined
}

function dragSlide(_track: HTMLElement, distance: number) {
  stopSlider()
  const neighbor = currentIndex.value + Math.sign(distance)
  if (neighbor < 0 || neighbor >= banners.value.length) {
    offset.value = -distance * .2
    return
  }
  visited.value.add(neighbor)
  offset.value = -distance
}

function settleDrag(distance: number, cancelled: boolean) {
  offset.value = 0
  if (!cancelled && Math.abs(distance) >= 34) {
    if (distance > 0) nextSlide()
    else prevSlide()
  }
  startSlider()
}

function manualNext() {
  nextSlide()
  startSlider()
}

function manualPrev() {
  prevSlide()
  startSlider()
}

onMounted(() => {
  showSlide(currentIndex.value)
  startSlider()
  document.addEventListener('visibilitychange', startSlider)
  reducedMotion?.addEventListener('change', startSlider)
})

onUnmounted(() => {
  stopSlider()
  document.removeEventListener('visibilitychange', startSlider)
  reducedMotion?.removeEventListener('change', startSlider)
})
</script>

<template>
  <section class="hero-slider">

    <div
      class="slider-track"
      v-on="drag.listeners"
      @click.capture="drag.stopDragClick"
      :style="{
        transform: `translateX(calc(${-currentIndex * 100}% + ${offset}px))`
      }"
    >

      <RouterLink
        v-for="(banner, index) in banners"
        :key="banner.title"
        :to="banner.to"
        class="slide"
        :class="{ 'slide--title-right': banner.align === 'right', 'slide--title-center': banner.align === 'center', 'slide--mobile-crop': banner.mobileImage }"
        :tabindex="currentIndex === index ? 0 : -1"
        :aria-label="banner.title"
      >
        <picture v-if="visited.has(index)">
          <source v-if="banner.mobileImage" media="(max-width: 768px)" :srcset="banner.mobileImage" />
          <img
            :src="banner.image"
            :fetchpriority="index === 0 ? 'high' : 'auto'"
            decoding="async"
            alt=""
          />
        </picture>
        <span class="campaign-headline">{{ banner.title }}<small>Koleksiyonu keşfet</small></span>
      </RouterLink>

    </div>

    <div class="controls-position">

      <SliderControls
        :current="currentIndex + 1"
        :total="banners.length"
        @prev="manualPrev"
        @next="manualNext"
      />

    </div>

  </section>
</template>

<style scoped>
.hero-slider {
  position: relative;
  width: 100%;
  overflow: hidden;
  background: #111111;
}

.slider-track {
  display: flex;
  touch-action: pan-y pinch-zoom;
  transition: transform 0.6s ease-in-out;
}
.slider-track.is-dragging { transition: none; user-select: none; }
.slider-track.is-dragging .slide { cursor: grabbing; }
@media (hover: hover) and (pointer: fine) { .slide { cursor: grab; } }

.slide {
  flex: 0 0 100%;
  min-width: 0;
  aspect-ratio: 16 / 7;
  border: none;
  padding: 0;
  background: transparent;
  position: relative;
  display: block;
  overflow: hidden;
}

.slide picture,
.slide img {
  width: 100%;
  height: 100%;
  display: block;
}

.slide img { object-fit: cover; object-position: center 37%; }

.campaign-headline {
  position: absolute;
  inset: 0;
  display: grid;
  align-content: center;
  justify-items: start;
  gap: 6px;
  padding: clamp(20px, 7vw, 104px);
  padding-right: 105px;
  color: white;
  background: linear-gradient(90deg, #090909cf 0%, #09090950 45%, transparent 75%);
  font-size: clamp(22px, 4.25vw, 68px);
  font-weight: 700;
  line-height: 1.1;
}

.slide--title-right .campaign-headline {
  justify-items: end;
  padding-left: 48%;
  padding-right: 8%;
  text-align: right;
  background: linear-gradient(270deg, #09090952, transparent 67%);
}

.slide--title-center .campaign-headline {
  align-content: start;
  justify-items: center;
  padding: clamp(18px, 4vw, 72px) 20px;
  text-align: center;
  color: #111;
  background: linear-gradient(180deg, #f5f5f5bf, transparent 55%);
}

.campaign-headline small {
  margin-top: 10px;
  width: max-content;
  background: white;
  color: #a60015;
  padding: 5px 12px;
  text-transform: uppercase;
  font-size: clamp(13px, 1.4vw, 19px);
  line-height: 1.4;
}

.controls-position {
  position: absolute;
  right: 24px;
  bottom: clamp(20px, 4vw, 60px);
  z-index: 2;
}

@media (max-width: 768px) {
  .slide { aspect-ratio: 5 / 6; }
  .slide img { object-position: 65% center; }
  .slide--title-right img { object-position: 29% center; }
  .slide--mobile-crop img { object-position: center; }
  .campaign-headline, .slide--title-right .campaign-headline, .slide--title-center .campaign-headline {
    align-content: end;
    justify-items: start;
    padding: 16px 85px 67px 17px;
    text-align: left;
    color: white;
    background: linear-gradient(0deg, #090909e8 0%, #09090924 60%, transparent);
    padding-bottom: 68px;
  }

  .controls-position {
    right: 12px;
    bottom: 12px;
  }

  .controls-position :deep(button) {
    width: 44px;
    height: 44px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .slider-track {
    transition: none;
  }
}
</style>
