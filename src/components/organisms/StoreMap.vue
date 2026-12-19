<script setup lang="ts">
import type { PropType } from 'vue'
import type { DirectoryStore, StoreRegion } from '~/types/commerce'

type Project = (coordinate: number[]) => [number, number]
interface Marker { id: string; x: number; y: number; stores: DirectoryStore[] }
interface MapArea { code?: string; city?: string; polygons: number[][][][] }

import { computed, onBeforeUnmount, onMounted, reactive, ref, watch, watchEffect } from 'vue'
import BaseIcon from '../atoms/BaseIcon.vue'
import geography from '../../data/storeMapBoundaries.json'
import regions from '../../data/storeRegions.json' with { type: 'json' }

const props = defineProps({
  stores: { type: Array as PropType<DirectoryStore[]>, required: true },
  city: { type: String, default: '' },
  district: { type: String, default: '' },
  selected: { type: String, default: '' }
})
const emit = defineEmits(['region', 'store'])
const viewport = ref<HTMLElement | null>(null)
const canvas = ref<HTMLCanvasElement | null>(null)
const dimensions = reactive({ width: 0, height: 0 })
const center = ref([35, 39])
const zoom = ref(1)
const fullscreen = ref(false)
const expanded = ref(false)
const maxZoom = 48
const unit = computed(() => Math.min(dimensions.width / 22, dimensions.height / 11))
const cityLabels = Object.entries(regions.zones)
  .filter(([key]) => key.endsWith('/'))
  .map(([, region]) => region)
const labels = computed(() => props.city
  ? [...new Set(props.stores.map(store => store.region).filter((region): region is StoreRegion => Boolean(region)))]
  : cityLabels)
let observer: ResizeObserver | undefined
let drag: { id: number; x: number; y: number } | undefined

function mercator(latitude: number) {
  const angle = Math.min(80, Math.max(-80, latitude)) * Math.PI / 180
  return 180 / Math.PI * Math.log(Math.tan(Math.PI / 4 + angle / 2))
}

const projector = computed(() => {
  const scale = unit.value * zoom.value
  const [longitude, latitude] = center.value
  const originX = dimensions.width / 2 - longitude * scale
  const originY = dimensions.height / 2 + mercator(latitude) * scale
  return (([x, y]: number[]) => [originX + x * scale, originY - mercator(y) * scale]) satisfies Project
})

function fit(entries: DirectoryStore[]) {
  const points = entries.flatMap(store => store.region ? [store.region.coordinate] : [])
  if (!points.length) return
  const xs = points.map(([x]) => x)
  const ys = points.map(([, y]) => y)
  const boundsX = [Math.min(...xs), Math.max(...xs)]
  const boundsY = [Math.min(...ys), Math.max(...ys)]
  center.value = [(boundsX[0] + boundsX[1]) / 2, (boundsY[0] + boundsY[1]) / 2]
  const scale = unit.value || 20
  zoom.value = Math.max(1, Math.min(18,
    Math.max(1, dimensions.width - 90) / Math.max(1, (boundsX[1] - boundsX[0]) * scale),
    Math.max(1, dimensions.height - 90) / Math.max(1, (mercator(boundsY[1]) - mercator(boundsY[0])) * scale)))
}

const markers = computed(() => {
  const groups: Marker[] = []
  const project = projector.value
  for (const store of props.stores) {
    if (!store.region?.coordinate) continue
    const [x, y] = project(store.region.coordinate)
    if (x < 16 || y < 16 || x > dimensions.width - 16 || y > dimensions.height - 16) continue
    const group = groups.find(marker => Math.hypot(marker.x - x, marker.y - y) < 40)
    if (group) group.stores.push(store)
    else groups.push({ id: store.id, x, y, stores: [store] })
  }
  return groups
})

function reset() {
  const store = props.stores.find(entry => entry.id === props.selected)
  if (store?.region?.coordinate) {
    center.value = store.region.coordinate
    zoom.value = 24
  } else if (props.city && props.stores.length) fit(props.stores)
  else {
    center.value = [35, 39]
    zoom.value = 1
  }
}

watch(() => [props.city, props.district, props.selected], reset, { immediate: true })

function isSelected(marker: Marker) {
  return marker.stores.some(store => store.id === props.selected)
}

function markerLabel({ stores }: Marker) {
  const [first] = stores
  if (stores.length === 1) return first.name
  const sameRegion = stores.every(store => store.city === first.city && store.district === first.district)
  return sameRegion ? `${first.region?.name ?? first.name} · ${stores.length} mağaza` : `${stores.length} mağaza · Bu alanı yakınlaştır`
}

function chooseMarker({ stores }: Marker) {
  const [first] = stores
  if (stores.length === 1) emit('store', first.id)
  else if (stores.every(store => store.city === first.city && store.district === first.district)) {
    if (props.city !== first.city || props.district !== first.district) emit('region', first.city, first.district)
    else fit(stores)
  } else fit(stores)
}

function pan(dx: number, dy: number) {
  const scale = unit.value * zoom.value
  if (!scale) return
  const [longitude, latitude] = center.value
  const projectedY = (mercator(latitude) + dy / scale) * Math.PI / 180
  center.value = [Math.min(60, Math.max(12, longitude - dx / scale)), Math.min(55, Math.max(25, Math.atan(Math.sinh(projectedY)) * 180 / Math.PI))]
}

function changeZoom(factor: number) {
  zoom.value = Math.max(1, Math.min(maxZoom, zoom.value * factor))
}

function readFullscreen() { fullscreen.value = document.fullscreenElement === viewport.value }

async function toggleFullscreen() {
  if (expanded.value) expanded.value = false
  else if (fullscreen.value) await document.exitFullscreen()
  else {
    try {
      if (!viewport.value?.requestFullscreen) expanded.value = true
      else await viewport.value.requestFullscreen()
    } catch { expanded.value = true }
  }
}

function handleKeys(event: KeyboardEvent) {
  if (event.key === 'Escape' && expanded.value) {
    expanded.value = false
    return
  }
  if (event.target !== viewport.value) return
  const arrows: Record<string, [number, number]> = { ArrowLeft: [34, 0], ArrowRight: [-34, 0], ArrowUp: [0, 34], ArrowDown: [0, -34] }
  if (arrows[event.key]) pan(...arrows[event.key])
  else if (event.key === '+') changeZoom(1.4)
  else if (event.key === '-') changeZoom(1 / 1.4)
  else if (event.key === 'Home') reset()
  else return
  event.preventDefault()
}

function startDrag(event: PointerEvent) {
  if (event.button !== 0) return
  drag = { id: event.pointerId, x: event.clientX, y: event.clientY }
  viewport.value?.setPointerCapture(event.pointerId)
}

function move(event: PointerEvent) {
  if (drag?.id !== event.pointerId) return
  pan(event.clientX - drag.x, event.clientY - drag.y)
  drag.x = event.clientX
  drag.y = event.clientY
}

function stopDrag(event: PointerEvent) {
  if (drag?.id === event.pointerId) drag = undefined
}

function drawLabels(ctx: CanvasRenderingContext2D, project: Project, width: number, height: number) {
  const drawn: { x: number; y: number; halfWidth: number }[] = []
  ctx.font = '600 12px system-ui, sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.lineJoin = 'round'
  ctx.lineWidth = 3
  ctx.strokeStyle = '#fff'
  ctx.fillStyle = '#393939'
  for (const { name, coordinate } of labels.value) {
    const [x, anchor] = project(coordinate)
    const y = anchor + 26
    const halfWidth = ctx.measureText(name).width / 2 + 5
    if (x - halfWidth < 8 || x + halfWidth > width - 8 || y < 10 || y > height - 34) continue
    if (drawn.some(label => Math.abs(label.y - y) < 16 && Math.abs(label.x - x) < label.halfWidth + halfWidth)) continue
    if (markers.value.some(marker => Math.abs(marker.y - y) < 22 && Math.abs(marker.x - x) < halfWidth + 16)) continue
    ctx.strokeText(name, x, y)
    ctx.fillText(name, x, y)
    drawn.push({ x, y, halfWidth })
  }
}

function draw() {
  const { width, height } = dimensions
  if (!canvas.value || !width || !height) return
  const scale = window.devicePixelRatio || 1
  const target = canvas.value
  target.width = Math.round(width * scale)
  target.height = Math.round(height * scale)
  const ctx = target.getContext('2d')
  if (!ctx) return
  ctx.scale(scale, scale)
  ctx.fillStyle = '#e2e2e2'
  ctx.fillRect(0, 0, width, height)
  const project = projector.value
  const areas: MapArea[] = [...geography.areas, ...regions.areas]
  for (const area of areas) {
    ctx.beginPath()
    for (const polygon of area.polygons) {
      for (const ring of polygon) {
        const [first, ...rest] = ring
        ctx.moveTo(...project(first))
        for (const point of rest) ctx.lineTo(...project(point))
        ctx.closePath()
      }
    }
    ctx.fillStyle = area.city ? area.city === props.city ? '#e9d2d5' : '#f1eded' : area.code === 'TUR' ? '#f8f8f8' : '#eaeaea'
    ctx.fill('evenodd')
    ctx.strokeStyle = area.city ? '#aeaeae' : '#aaaaaa'
    ctx.lineWidth = area.city ? .65 : 1
    ctx.stroke()
  }
  drawLabels(ctx, project, width, height)
}

watchEffect(draw, { flush: 'post' })
onMounted(() => {
  if (!viewport.value) return
  document.addEventListener('fullscreenchange', readFullscreen)
  observer = new ResizeObserver(([entry]) => {
    const firstSize = !dimensions.width
    dimensions.width = entry.contentRect.width
    dimensions.height = entry.contentRect.height
    if (firstSize && props.city) reset()
  })
  observer.observe(viewport.value)
})
onBeforeUnmount(() => {
  observer?.disconnect()
  document.removeEventListener('fullscreenchange', readFullscreen)
})
</script>

<template>
  <figure class="store-map">
    <div
      ref="viewport"
      class="map-viewport"
      :class="{ expanded }"
      role="region"
      aria-label="Mağaza haritası"
      tabindex="0"
      @keydown="handleKeys"
      @pointerdown.self="startDrag"
      @pointermove="move"
      @pointerup="stopDrag"
      @pointercancel="stopDrag"
      @lostpointercapture="stopDrag"
    >
      <canvas ref="canvas" aria-hidden="true" />
      <button
        v-for="marker in markers"
        :key="marker.id"
        type="button"
        class="store-pin"
        :class="{ selected: isSelected(marker), cluster: marker.stores.length > 1 }"
        :style="{ left: marker.x + 'px', top: marker.y + 'px' }"
        :aria-pressed="isSelected(marker)"
        :aria-label="markerLabel(marker)"
        @click="chooseMarker(marker)"
      >
        <span v-if="marker.stores.length > 1">{{ marker.stores.length }}</span>
        <BaseIcon v-else name="pin" :size="19" />
      </button>
      <div class="map-buttons" aria-label="Harita denetimleri">
        <button type="button" aria-label="Yakınlaştır" :disabled="zoom >= maxZoom" @click="changeZoom(1.4)">+</button>
        <button type="button" aria-label="Uzaklaştır" :disabled="zoom <= 1" @click="changeZoom(1 / 1.4)">−</button>
        <button type="button" aria-label="Haritayı ortala" @click="reset">⌂</button>
        <button type="button" :aria-label="fullscreen || expanded ? 'Tam ekrandan çık' : 'Tam ekran'" @click="toggleFullscreen"><BaseIcon name="expand" :size="20" /></button>
      </div>
      <div class="map-attribution"><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap katkıcıları</a> · <a href="https://www.geoboundaries.org/api/current/gbOpen/TUR/ADM2/" target="_blank" rel="noopener">geoBoundaries</a></div>
    </div>
    <figcaption>İşaretler mağazaların yaklaşık ilçe veya il merkezini gösterir. Zemin haritası <a href="https://www.naturalearthdata.com/about/terms-of-use/" target="_blank" rel="noopener">Natural Earth</a>.</figcaption>
  </figure>
</template>

<style scoped>
.store-map { min-width: 0; margin: 0; }
.map-viewport { position: relative; isolation: isolate; height: clamp(340px, 44vw, 660px); border: 1px solid var(--color-border); overflow: hidden; background: #e2e2e2; touch-action: none; cursor: grab; }
.map-viewport:fullscreen, .map-viewport.expanded { width: 100%; height: 100%; }
.map-viewport.expanded { position: fixed; inset: 0; z-index: 100; }
.map-viewport:active { cursor: grabbing; }
canvas { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
.store-pin { position: absolute; display: inline-flex; align-items: center; justify-content: center; transform: translate(-50%, -50%); width: 32px; height: 32px; padding: 0; border: 1px solid #333; border-radius: 50%; background: #fff; color: #222; box-shadow: 0 2px 5px #0003; font: inherit; }
.store-pin.cluster { background: #303030; color: #fff; border: 2px solid #fff; font-weight: var(--font-weight-bold); }
.store-pin:hover, .store-pin.selected { z-index: 1; background: var(--color-action); color: #fff; }
.map-buttons { position: absolute; z-index: 2; right: 10px; bottom: 32px; display: grid; gap: 2px; }
.map-buttons button { display: grid; place-items: center; width: 42px; height: 42px; padding: 0; border: 1px solid #777; background: #fff; font-size: 22px; }
.map-buttons button:disabled { opacity: .55; }
figcaption { margin: 8px 0 0; font-size: 13px; color: #555; }
figcaption a { text-decoration: underline; }
.map-attribution { position: absolute; z-index: 2; inset: auto 0 0 auto; padding: 3px 5px; background: #ffffffec; font-size: 11px; }
.map-attribution a { text-decoration: underline; }
@media (max-width: 760px) {
  .map-viewport { touch-action: pan-y; }
  .map-viewport:fullscreen, .map-viewport.expanded { touch-action: none; }
}
</style>
