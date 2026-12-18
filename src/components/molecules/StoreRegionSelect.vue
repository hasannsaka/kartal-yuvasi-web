<script setup lang="ts">
import type { PropType } from 'vue'

import { computed, nextTick, ref, useId, watch } from 'vue'

const props = defineProps({
  label: { type: String, required: true },
  caption: { type: String, required: true },
  placeholder: { type: String, required: true },
  options: { type: Array as PropType<{ id: string; name: string }[]>, required: true },
  disabled: Boolean
})
const value = defineModel({ type: String, default: '' })
const id = useId()
const open = ref(false)
const filter = ref('')
const trigger = ref<HTMLButtonElement | null>(null)
const search = ref<HTMLInputElement | null>(null)
const chosen = computed(() => props.options.find(option => option.id === value.value)?.name ?? props.placeholder)
function normalize(text: string) {
  return text.toLocaleLowerCase('tr').normalize('NFD').replace(/\p{M}/gu, '').replaceAll('ı', 'i')
}
const matches = computed(() => props.options.filter(option => normalize(option.name).includes(normalize(filter.value.trim()))))

async function toggle() {
  open.value = !open.value
  if (!open.value) return
  filter.value = ''
  await nextTick()
  search.value?.focus()
}

function close(restore = false) {
  if (!open.value) return
  open.value = false
  if (restore) trigger.value?.focus()
}

function choose(id: string) {
  value.value = id
  close(true)
}

watch(() => props.disabled, disabled => { if (disabled) close() })
</script>

<template>
  <div class="region-select" @keydown.esc.stop="close(true)" @focusout="!($event.currentTarget as HTMLElement).contains($event.relatedTarget as Node | null) && close()">
    <span :id="id + '-label'" class="region-label">{{ label }}</span>
    <span class="region-caption" aria-hidden="true">{{ caption }}</span>
    <button ref="trigger" type="button" class="region-trigger" :disabled="disabled" :aria-expanded="open" :aria-controls="open ? id : undefined" :aria-labelledby="id + '-label ' + id + '-value'" @click="toggle">
      <span :id="id + '-value'" :class="{ placeholder: !value }">{{ chosen }}</span>
      <span aria-hidden="true">▾</span>
    </button>
    <div v-if="open" :id="id" class="region-dropdown">
      <input ref="search" v-model="filter" type="search" :aria-label="label + ' ara'" :placeholder="label + ' ara'" autocomplete="off" @keydown.enter.prevent="matches.length && choose(matches[0].id)" />
      <div class="region-options">
        <button v-if="value && !filter" type="button" @click="choose('')">{{ placeholder }}</button>
        <button v-for="option in matches" :key="option.id" type="button" :aria-pressed="value === option.id" @click="choose(option.id)">{{ option.name }}</button>
        <p v-if="!matches.length" role="status">Sonuç bulunamadı.</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.region-select { position: relative; display: grid; min-width: 0; gap: 4px; }
.region-label { margin-bottom: 4px; font-size: 12px; line-height: 16px; }
.region-caption { font-size: 16px; line-height: 24px; }
.region-trigger { display: flex; justify-content: space-between; align-items: center; gap: 4px; min-height: 44px; padding: 6px 12px; border: 1px solid var(--control-border); background: white; color: inherit; font-size: 15px; text-align: start; }
.region-trigger span:first-child { min-width: 0; overflow-wrap: anywhere; }
.region-trigger .placeholder { color: #5f6368; }
.region-trigger:disabled { background: var(--color-surface); opacity: .7; }
.region-dropdown { position: absolute; inset: calc(100% + 4px) auto auto 0; z-index: 3; width: min(320px, calc(100vw - 48px)); border: 1px solid var(--color-border); background: white; box-shadow: var(--shadow-panel); }
.region-select:last-child .region-dropdown { inset-inline: auto 0; }
input { display: block; width: 100%; min-height: 38px; padding: 6px 12px; border: 0; border-bottom: 1px solid var(--color-border); font: inherit; }
.region-options { max-height: 270px; overflow: auto; overscroll-behavior: contain; }
.region-options button, .region-options p { display: block; width: 100%; min-height: 32px; margin: 0; padding: 6px 12px; border: 0; background: white; color: inherit; text-align: start; font: inherit; }
.region-options button:hover, .region-options button[aria-pressed="true"] { background: var(--color-surface); }
</style>
