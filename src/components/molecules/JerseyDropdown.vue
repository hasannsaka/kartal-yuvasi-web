<script setup lang="ts" generic="Value extends string | number">
import { computed, nextTick, onBeforeUnmount, ref, useId } from 'vue'
import BaseIcon from '../atoms/BaseIcon.vue'

const props = withDefaults(defineProps<{
  label: string
  options: { label: string; value: Value; photo?: string; number?: number }[]
  placeholder?: string
}>(), { placeholder: 'Seçiniz' })
const value = defineModel<Value>({ required: true })
const id = useId()
const control = ref<HTMLElement | null>(null)
const trigger = ref<HTMLButtonElement | null>(null)
const list = ref<HTMLElement | null>(null)
const open = ref(false)
const above = ref(false)
const active = ref(-1)
const selection = computed(() => props.options.find(option => option.value === value.value))
const hasPhotos = computed(() => props.options.some(option => option.photo))

function close() {
  open.value = false
  window.removeEventListener('pointerdown', dismiss)
}

function dismiss(event: PointerEvent) {
  if (!control.value?.contains(event.target as Node | null)) close()
}

function highlight(index: number) {
  active.value = Math.max(0, Math.min(index, props.options.length - 1))
  nextTick(() => list.value?.children[active.value]?.scrollIntoView({ block: 'nearest' }))
}

function show(defaultIndex = 0) {
  if (!trigger.value) return
  const box = trigger.value.getBoundingClientRect()
  above.value = window.innerHeight - box.bottom < 248 && box.top > window.innerHeight - box.bottom
  open.value = true
  const selected = props.options.findIndex(option => option.value === value.value)
  highlight(selected < 0 ? defaultIndex : selected)
  window.addEventListener('pointerdown', dismiss)
}

function select(index: number) {
  if (!props.options[index]) return
  value.value = props.options[index].value
  trigger.value?.focus({ preventScroll: true })
  close()
}

function handleKey(event: KeyboardEvent) {
  const { key } = event
  if (key === 'Tab') return close()
  if (key === 'Escape' && open.value) {
    event.preventDefault()
    event.stopPropagation()
    return close()
  }
  if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(key)) {
    event.preventDefault()
    const last = props.options.length - 1
    if (!open.value) return show(key === 'ArrowUp' || key === 'End' ? last : 0)
    if (key === 'Home' || key === 'End') return highlight(key === 'Home' ? 0 : last)
    return highlight(active.value + (key === 'ArrowDown' ? 1 : -1))
  }
  if (key === 'Enter' || key === ' ') {
    event.preventDefault()
    return open.value ? select(active.value) : show()
  }
  if (open.value && key.length === 1 && !event.ctrlKey && !event.metaKey) {
    const character = key.toLocaleLowerCase('tr-TR')
    const index = props.options.findIndex(option => option.label.toLocaleLowerCase('tr-TR').startsWith(character))
    if (index >= 0) highlight(index)
  }
}

onBeforeUnmount(close)
</script>

<template>
  <div ref="control" class="jersey-dropdown" :class="{ above, 'photo-options': hasPhotos }">
    <button
      ref="trigger"
      class="jersey-dropdown-trigger"
      type="button"
      role="combobox"
      :aria-label="label"
      :aria-controls="id"
      :aria-expanded="open"
      :aria-activedescendant="open && active >= 0 ? id + '-' + active : undefined"
      @click="open ? close() : show()"
      @keydown="handleKey"
    >
      <span>{{ selection?.label ?? placeholder }}</span>
      <BaseIcon name="chevron-down" :size="16" />
    </button>
    <ul v-if="open" :id="id" ref="list" role="listbox" :aria-label="label" class="jersey-dropdown-list">
      <li
        v-for="(option, index) in options"
        :id="id + '-' + index"
        :key="option.value"
        role="option"
        :aria-selected="option.value === value"
        :class="{ highlighted: index === active }"
        @mousedown.prevent
        @click="select(index)"
      >
        <img v-if="option.photo" :src="option.photo" alt="" width="25" height="25" loading="lazy" decoding="async" />
        <span>{{ option.label }}</span>
        <b v-if="option.number != null" class="jersey-option-number">{{ option.number }}</b>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.jersey-dropdown { position: relative; flex: none; min-width: 0; }
.jersey-dropdown-trigger { width: 100%; min-height: var(--control-height); display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 0 12px; border: 1px solid var(--control-border); background: var(--color-white); color: var(--color-black); font: inherit; text-align: start; }
.jersey-dropdown-trigger span { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.jersey-dropdown-trigger svg { flex: none; }
.jersey-dropdown-list { position: absolute; z-index: 5; inset: 100% 0 auto; max-height: min(236px, 44dvh); overflow: auto; overscroll-behavior: contain; margin: 0; padding: 4px 0; border: 1px solid var(--control-border); background: var(--color-white); color: var(--color-black); box-shadow: var(--shadow-panel); list-style: none; }
.above .jersey-dropdown-list { inset: auto 0 100%; }
.jersey-dropdown-list li { display: flex; align-items: center; gap: 8px; min-height: 34px; padding: 4px 12px; cursor: pointer; }
.jersey-dropdown-list li:hover, .jersey-dropdown-list li.highlighted { background: var(--color-surface); }
.jersey-dropdown-list [aria-selected='true'] { font-weight: var(--font-weight-semibold); }
.jersey-dropdown-list img { flex: none; object-fit: contain; }
.jersey-option-number { flex: none; margin-inline-start: auto; font-variant-numeric: tabular-nums; }
.photo-options .jersey-dropdown-trigger { padding-inline: 16px; }
.photo-options .jersey-dropdown-list { max-height: min(156px, 44dvh); }
.photo-options .jersey-dropdown-list li { min-height: 45px; }
</style>
