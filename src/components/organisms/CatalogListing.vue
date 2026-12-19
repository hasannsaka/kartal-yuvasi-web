<script setup lang="ts">
import { useCatalogStore } from '../../stores/catalog'
import type { PropType } from 'vue'
import type { CatalogField, CatalogFilters as FilterValues, Product } from '~/types/commerce'
import { ref } from 'vue'
import CatalogFilters from '../molecules/CatalogFilters.vue'
import ProductCard from '../molecules/ProductCard.vue'
import BaseIcon from '../atoms/BaseIcon.vue'
import BaseDrawer from '../molecules/BaseDrawer.vue'
import { catalogSortOptions } from '../../data/catalog'

defineProps({
  fields: { type: Array as PropType<CatalogField[]>, required: true },
  filters: { type: Object as PropType<FilterValues>, required: true },
  products: { type: Array as PropType<Product[]>, required: true },
  total: { type: Number, required: true },
  sort: { type: String, required: true },
  defaultSortLabel: { type: String, default: 'Varsayılan' },
  inlineSort: Boolean,
  hasCatalog: Boolean,
  emptyMessage: {
    type: String,
    default: 'Bu bölüm için yerel katalogda henüz ürün yok.'
  }
})

defineEmits(['update-filters', 'clear-filters', 'sort', 'load-more'])
const catalog = useCatalogStore()
const showFilters = ref(false)
const drawer = ref<InstanceType<typeof BaseDrawer> | null>(null)
const columns = ref(3)

function openFilters() {
  drawer.value?.open()
  showFilters.value = true
}
</script>

<template>
  <div v-if="hasCatalog" class="catalog-listing">
    <div class="catalog-toolbar" :class="{ 'toolbar-inline-sort': inlineSort }">
      <button
        type="button"
        class="filter-toggle"
        aria-controls="catalog-filter-drawer"
        aria-haspopup="dialog"
        :aria-expanded="showFilters"
        @click="openFilters"
      >
        <BaseIcon name="filter" :size="18" /> Filtreler
      </button>
      <p class="result-count" role="status">{{ total }} ürün</p>
      <div v-if="inlineSort" class="sort-buttons" role="group" aria-label="Sıralama">
        <button
          v-for="option in catalogSortOptions"
          :key="option.value"
          type="button"
          :aria-pressed="sort === option.value"
          @click="$emit('sort', sort === option.value ? '' : option.value)"
        >{{ option.label }}</button>
      </div>
      <label class="sort-field">
        <span>Sıralama</span>
        <select :value="sort" aria-label="Sıralama" @change="$emit('sort', ($event.target as HTMLSelectElement).value)">
          <option value="">{{ defaultSortLabel }}</option>
          <option v-for="option in catalogSortOptions" :key="option.value" :value="option.value">{{ option.label }}</option>
        </select>
      </label>
      <div class="column-buttons" role="group" aria-label="Ürün sütun sayısı">
        <button v-for="count in [2, 3]" :key="count" type="button" :aria-label="count + ' sütun'" :aria-pressed="columns === count" @click="columns = count">
          <BaseIcon :name="count === 2 ? 'grid-two' : 'grid-three'" :size="20" />
        </button>
      </div>
    </div>

    <div v-if="$slots.caption" class="catalog-caption">
      <slot name="caption" />
    </div>

    <BaseDrawer id="catalog-filter-drawer" ref="drawer" title="Filtreler" @close="showFilters = false">
      <CatalogFilters
        :fields="fields"
        :filters="filters"
        @update="$emit('update-filters', $event)"
        @clear="$emit('clear-filters')"
      />
      <template #actions>
        <button class="show-filter-results" type="button" @click="drawer?.close()">Ürünleri göster ({{ total }})</button>
      </template>
    </BaseDrawer>

    <ul v-if="products.length" class="catalog-products" :class="{ 'wide-products': columns === 2 }">
      <li v-for="product in products" :key="product.id">
        <ProductCard :product="product" listing />
        <button class="quick-preview-button" type="button" :aria-label="product.name + ' hızlı önizleme'" @click="catalog.showPreview(product)">
          Hızlı önizleme
        </button>
      </li>
    </ul>
    <div v-else class="catalog-empty">
      <p>Filtrelerine uyan ürün bulunamadı.</p>
      <button type="button" @click="$emit('clear-filters')">Filtreleri temizle</button>
    </div>
    <div v-if="products.length && products.length < total" class="catalog-more">
      <p aria-live="polite">{{ products.length }} / {{ total }} sonuç</p>
      <button type="button" @click="$emit('load-more')">Daha fazla göster</button>
    </div>
  </div>
  <div v-else class="catalog-empty">
    <p>{{ emptyMessage }}</p>
    <slot name="empty-action" />
  </div>
</template>

<style scoped>
.catalog-more {
  grid-column: 1 / -1;
  text-align: center;
  padding: 14px 0;
}
.catalog-more p { margin: 0 0 10px; color: #555; font-size: 14px; }

.catalog-more button {
  min-height: 44px;
  width: min(360px, 100%);
  border: 1px solid var(--color-black);
  padding: 8px 24px;
  background: var(--color-white);
  color: var(--color-black);
  font-weight: 700;
}

.catalog-listing {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: start;
  gap: 16px 24px;
}

.catalog-caption { grid-column: 1 / -1; }

.catalog-toolbar {
  grid-column: 1 / -1;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  min-height: 54px;
  padding: 3px 0;
  border-bottom: 1px solid #e9e9e9;
}

.result-count {
  margin: 0;
  font-size: 14px;
  color: #555;
}

.sort-field {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-inline-start: auto;
  font-size: 13px;
  font-weight: 700;
  text-transform: uppercase;
}

.sort-field select,
.filter-toggle {
  min-height: 42px;
  border: 0;
  padding: 6px 10px;
  background: var(--color-white);
  color: var(--color-black);
  font: inherit;
}
.sort-field select { border-bottom: 1px solid #aaa; }
.sort-buttons { display: none; }
.column-buttons { display: none; }
.show-filter-results { width: 100%; min-height: 42px; border: 0; background: #252525; color: white; font-weight: 700; }

@media (min-width: 900px) {
  .toolbar-inline-sort .sort-field { display: none; }
  .sort-buttons {
    display: flex;
    flex: 1;
    justify-content: center;
    gap: clamp(10px, 2.5vw, 32px);
  }
  .sort-buttons button {
    min-height: 40px;
    padding: 4px 6px;
    border: 0;
    border-bottom: 2px solid transparent;
    color: #222;
    background: transparent;
    font-size: 13px;
    font-weight: 700;
    text-transform: uppercase;
  }
  .sort-buttons button[aria-pressed='true'], .sort-buttons button:hover { border-bottom-color: #222; }
  .column-buttons { display: flex; align-items: center; gap: 4px; }
  .column-buttons button { display: grid; place-items: center; width: 36px; height: 38px; border: 0; background: white; color: #777; }
  .column-buttons button[aria-pressed='true'] { color: #111; }
}

.filter-toggle {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 0;
  background: transparent;
  min-height: 45px;
  font-size: var(--text-toolbar);
  line-height: var(--line-toolbar);
  font-weight: 700;
  text-transform: uppercase;
}

.catalog-products {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  align-items: stretch;
  gap: clamp(12px, 2.8vw, 40px);
  list-style: none;
  padding: 0;
  margin: 0;
}
.catalog-products.wide-products { grid-template-columns: repeat(2, minmax(0, 1fr)); }

.catalog-empty {
  padding: 36px 20px;
  text-align: center;
  background: var(--color-gray-100);
}

.catalog-empty p {
  margin: 0;
}

.catalog-empty button,
.catalog-empty :deep(a) {
  display: inline-block;
  margin-top: 14px;
  padding: 9px 12px;
  border: 1px solid var(--color-black);
  background: var(--color-white);
  color: var(--color-black);
}

@media (max-width: 899px) {
  .catalog-products {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .catalog-products {
    gap: 8px;
  }
}

@media (max-width: 480px) {
  .catalog-products {
    margin-inline: calc(-1 * var(--storefront-gutter));
    gap: 2px;
  }

  .catalog-toolbar {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    gap: 6px 12px;
  }

  .result-count {
    display: none;
  }

  .sort-field {
    position: relative;
    justify-self: end;
    min-height: 44px;
    margin: 0 8px 0 0;
    padding-inline: 12px;
    font-size: var(--text-toolbar);
    line-height: var(--line-toolbar);
    font-weight: var(--font-weight-semibold);
  }

  .sort-field::after { content: '↕'; font-size: 18px; }
  .sort-field:focus-within { outline: 2px solid #555; outline-offset: 1px; }

  .sort-field select {
    position: absolute;
    inset: 0;
    width: 100%;
    opacity: 0;
    cursor: pointer;
  }
}
.catalog-products > li { position: relative; }
.quick-preview-button { position: absolute; z-index: 1; top: 6px; right: 6px; min-height: 36px; padding: 4px 10px; border: 1px solid var(--control-border); background: white; color: var(--color-black); font-size: 13px; }
@media (hover: hover) and (pointer: fine) {
  .catalog-products > li:not(:hover):not(:focus-within) .quick-preview-button {
    opacity: 0;
  }
}
.quick-preview-button:hover { border-color: var(--color-black); }
.quick-preview-button:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }
</style>
