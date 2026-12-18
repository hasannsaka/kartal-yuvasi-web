<script setup lang="ts">
import type { PropType } from 'vue'
import type { CatalogField, CatalogFilters } from '~/types/commerce'
import { ref, watch } from 'vue'

const props = defineProps({
  fields: { type: Array as PropType<CatalogField[]>, required: true },
  filters: { type: Object as PropType<CatalogFilters>, required: true }
})

const emit = defineEmits(['update', 'clear'])
const minimum = ref('')
const maximum = ref('')
const priceError = ref(false)

watch([() => props.filters.min, () => props.filters.max], ([min, max]) => {
  minimum.value = min === undefined ? '' : String(min)
  maximum.value = max === undefined ? '' : String(max)
  priceError.value = false
}, { immediate: true })

function applyPrices() {
  const min = minimum.value === '' ? undefined : Number(minimum.value)
  const max = maximum.value === '' ? undefined : Number(maximum.value)

  priceError.value = min !== undefined && max !== undefined && min > max
  if (!priceError.value) emit('update', { min, max })
}

function clearFilters() {
  minimum.value = ''
  maximum.value = ''
  priceError.value = false
  emit('clear')
}
</script>

<template>
  <div class="catalog-filters">
    <div class="filter-heading">
      <strong>Filtreler</strong>
      <button type="button" class="reset-button" @click="clearFilters">
        Temizle
      </button>
    </div>

    <div v-for="field in fields" :key="field.key" class="filter-field">
      <label :for="'catalog-' + field.key">{{ field.label }}</label>
      <select
        :id="'catalog-' + field.key"
        :value="filters[field.key] ?? ''"
        @change="emit('update', { [field.key]: ($event.target as HTMLSelectElement).value })"
      >
        <option value="">Tümü</option>
        <option v-for="option in field.options" :key="option.value" :value="option.value">
          {{ option.label }}
        </option>
      </select>
    </div>

    <form class="price-filter" @submit.prevent="applyPrices">
      <fieldset>
        <legend>Fiyat (₺)</legend>
        <div class="price-range">
          <label>
            En düşük
            <input v-model="minimum" type="number" min="0" step="0.01" inputmode="decimal" @input="priceError = false" />
          </label>
          <label>
            En yüksek
            <input v-model="maximum" type="number" min="0" step="0.01" inputmode="decimal" @input="priceError = false" />
          </label>
        </div>
      </fieldset>
      <p v-if="priceError" class="price-error" role="alert">
        En düşük fiyat, en yüksek fiyattan büyük olamaz.
      </p>
      <button type="submit" class="apply-button">Fiyatı uygula</button>
    </form>
  </div>
</template>

<style scoped>
.catalog-filters {
  border: 1px solid #e0e0e0;
  background: var(--color-white);
  padding: 16px;
}

.filter-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  padding-bottom: 12px;
  border-bottom: 1px solid #e0e0e0;
}

.reset-button {
  border: 0;
  background: transparent;
  color: var(--color-black);
  padding: 6px 0;
  text-decoration: underline;
}

.filter-field,
.price-filter {
  margin-top: 16px;
}

label,
legend {
  display: block;
  font-size: 13px;
  font-weight: 700;
}

input,
select {
  display: block;
  width: 100%;
  min-width: 0;
  min-height: 42px;
  margin-top: 5px;
  border: 1px solid #ccc;
  background: var(--color-white);
  color: var(--color-black);
  padding: 6px 8px;
  font-size: 14px;
}

fieldset {
  min-width: 0;
  border: 0;
  margin: 0;
  padding: 0;
}

legend {
  margin-bottom: 8px;
  padding: 0;
}

.price-range {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

.price-range label {
  font-weight: 400;
}

.price-error {
  color: var(--color-red);
  font-size: 13px;
}

.apply-button {
  min-height: 42px;
  margin-top: 12px;
  width: 100%;
  border: 0;
  background: var(--color-black);
  color: var(--color-white);
  font-weight: 700;
}
</style>
