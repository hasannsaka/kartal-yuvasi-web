<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import BaseIcon from '../atoms/BaseIcon.vue'
import ProductCard from '../molecules/ProductCard.vue'
import { bestSellerProducts } from '../../data/products'

const props = defineProps({ initialQuery: { type: String, default: '' } })
const emit = defineEmits(['close', 'search'])
const dialog = ref<HTMLDialogElement | null>(null)
const input = ref<HTMLInputElement | null>(null)
const featuredList = ref<HTMLElement | null>(null)
const term = ref(props.initialQuery)
const popularSearches = ['Forma', 'Sweatshirt', 'Mont']
const featured = bestSellerProducts.filter(product => product.image).slice(0, 6)
let previousOverflow: string | undefined

onMounted(() => {
  previousOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
  dialog.value?.showModal()
  input.value?.focus()
})

onBeforeUnmount(() => {
  dialog.value?.close()
  if (previousOverflow !== undefined) document.body.style.overflow = previousOverflow
})

function submit() {
  const query = term.value.trim()
  if (query) emit('search', query)
}

function handleEnter(event: KeyboardEvent) {
  if (event.isComposing) return
  event.preventDefault()
  submit()
}

function closeForProduct(event: MouseEvent) {
  if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) emit('close')
}

function scrollFeatured(direction: number) {
  const list = featuredList.value
  const firstCard = list?.firstElementChild
  const nextCard = list?.children[1]
  if (list && firstCard instanceof HTMLElement && nextCard instanceof HTMLElement) {
    list.scrollBy({ left: direction * (nextCard.offsetLeft - firstCard.offsetLeft) })
  }
}
</script>

<template>
  <dialog id="site-search" ref="dialog" class="search-overlay" aria-label="Ürün arama" @cancel.prevent="emit('close')" @click.self="emit('close')">
    <div class="search-panel">
      <label class="search-label" for="search-query">Arama</label>
      <form class="search-row" role="search" @submit.prevent="submit">
        <div class="input-section">
          <input
            id="search-query"
            ref="input"
            v-model="term"
            type="search"
            aria-label="Ürün ara"
            autocomplete="off"
            placeholder="Ara"
            @keydown.enter="handleEnter"
            @keydown.esc.prevent.stop="emit('close')"
          />
          <button type="submit" class="search-button" aria-label="Ara"><BaseIcon name="search" :size="23" /></button>
        </div>
        <button type="button" class="close-button" aria-label="Aramayı kapat" @click="emit('close')"><BaseIcon name="close" :size="24" /></button>
      </form>

      <div class="popular-searches">
        <strong>Popüler Aramalar</strong>
        <button v-for="item in popularSearches" :key="item" type="button" @click="emit('search', item)">
          <span aria-hidden="true">▸</span> {{ item }}
        </button>
      </div>
      <section v-if="featured.length" class="search-featured" aria-labelledby="search-featured-heading">
        <h2 id="search-featured-heading">Sizin İçin Seçtiklerimiz</h2>
        <ul id="search-featured-list" ref="featuredList">
          <li v-for="product in featured" :key="product.slug">
            <ProductCard :product="product" @click="closeForProduct" />
          </li>
        </ul>
        <div class="featured-controls">
          <button type="button" aria-label="Önceki ürünler" aria-controls="search-featured-list" @click="scrollFeatured(-1)">
            <BaseIcon name="chevron-left" :size="18" />
          </button>
          <button type="button" aria-label="Sonraki ürünler" aria-controls="search-featured-list" @click="scrollFeatured(1)">
            <BaseIcon name="chevron-right" :size="18" />
          </button>
        </div>
      </section>
    </div>
  </dialog>
</template>

<style scoped>
.search-overlay {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  max-width: none;
  max-height: none;
  border: 0;
  padding: 0;
  margin: 0;
  background: transparent;
}
.search-overlay::backdrop { background: rgb(0 0 0 / 34%); }
.search-panel {
  width: min(930px, calc(100% - 24px));
  max-height: calc(100dvh - 24px);
  margin: 12px 12px 0 auto;
  padding: 22px 26px;
  overflow: auto;
  background: white;
}
.search-label { display: block; margin-bottom: 8px; color: #636970; font-size: 14px; }
.search-row { display: flex; align-items: center; gap: 14px; }
.input-section { position: relative; flex: 1; min-width: 0; }
.input-section input { width: 100%; min-height: var(--control-height); padding: 0 46px 0 16px; border: 1px solid #c5c5c5; background: white; font-size: 16px; }
.input-section input:focus-visible { outline: 1px solid #333; outline-offset: 1px; }
.input-section input::-webkit-search-cancel-button { display: none; }
.search-button, .close-button { display: grid; place-items: center; width: 36px; height: 42px; padding: 0; border: 0; background: transparent; color: #161616; }
.search-button { position: absolute; inset: 1px 5px auto auto; }
.close-button { flex: none; }
.popular-searches { display: flex; align-items: center; flex-wrap: wrap; gap: 8px 18px; margin-top: 18px; font-size: 14px; }
.popular-searches button { padding: 4px 0; border: 0; background: transparent; color: inherit; }
.popular-searches button:hover { text-decoration: underline; }
.search-featured { position: relative; display: none; margin-top: 18px; }
.search-featured h2 { margin: 0; text-align: center; font-size: 15px; }
.search-featured ul {
  display: grid; grid-auto-flow: column; grid-auto-columns: 128px; gap: 14px;
  margin: 0; padding: 12px 5px 8px; overflow-x: auto; list-style: none; scroll-snap-type: x proximity;
  scrollbar-width: none;
}
.featured-controls { display: flex; justify-content: center; gap: 8px; }
.featured-controls button { display: grid; place-items: center; width: 40px; height: 36px; border: 0; border-radius: 6px; background: var(--color-surface); }
.search-featured li { padding: 8px; border: 1px solid #eee; border-radius: 10px; scroll-snap-align: start; }
.search-featured :deep(.product-card) { text-align: center; }
.search-featured :deep(.product-image) { background: white; }
.search-featured :deep(.product-info) { padding: 12px 4px; background: white; }
.search-featured :deep(.prices) { justify-content: center; font-size: 15px; gap: 4px 8px; }
.search-featured :deep(.prices span) { white-space: nowrap; }
.search-featured :deep(.product-name) {
  display: -webkit-box; overflow: hidden; white-space: normal; -webkit-line-clamp: 2; -webkit-box-orient: vertical;
}
@media (max-width: 768px) {
  .search-overlay::backdrop { background: rgb(0 0 0 / 14%); }
  .search-panel {
    width: calc(100% - 16px);
    max-height: calc(100dvh - var(--header-mobile-height) - 32px);
    margin: calc(var(--header-mobile-height) + 56px) auto 0;
    padding: 20px clamp(14px, 7vw, 28px);
    border-radius: 16px;
    box-shadow: 0 4px 24px rgb(0 0 0 / 14%);
  }
  .search-label { display: none; }
  .search-row { gap: 8px; }
  .close-button { width: 28px; }
  .popular-searches { display: none; }
  .search-featured { display: block; }
  .featured-controls { position: absolute; inset: 48% -10px auto; justify-content: space-between; pointer-events: none; }
  .featured-controls button { width: 36px; height: 36px; border-radius: 50%; background: #ececec; pointer-events: auto; }
}
</style>
