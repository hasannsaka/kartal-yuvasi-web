<script setup lang="ts">
import type { PropType } from 'vue'

defineProps({
  label: { type: String, required: true },
  options: { type: Array as PropType<{ id: string; name: string }[]>, required: true },
  placeholder: { type: String, default: 'Seçiniz' },
  disabled: Boolean,
  required: Boolean
})
const value = defineModel({ type: String, default: '' })
</script>

<template>
  <label class="service-select">
    <span>{{ label }}</span>
    <select v-model="value" :disabled="disabled" :required="required">
      <option value="" :disabled="required">{{ placeholder }}</option>
      <option v-for="option in options" :key="option.id" :value="option.id">{{ option.name }}</option>
    </select>
  </label>
</template>

<style scoped>
.service-select { display: grid; gap: 6px; min-width: 0; }
span { font-weight: var(--font-weight-semibold); }
select { width: 100%; min-height: var(--control-height); border: 1px solid var(--control-border); background: var(--color-white); padding-inline: 12px; color: var(--color-black); font-size: var(--text-control); line-height: var(--line-control); }
select:disabled { background: var(--color-surface); color: #666; }
</style>
