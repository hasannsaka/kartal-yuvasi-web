<script setup lang="ts">
import { ref } from 'vue'
import BaseIcon from '../atoms/BaseIcon.vue'

defineProps({ title: { type: String, required: true } })
defineEmits(['close'])
const drawer = ref<HTMLDialogElement | null>(null)

function open() {
  if (drawer.value && !drawer.value.open) drawer.value.showModal()
}

function close() {
  drawer.value?.close()
}

defineExpose({ open, close })
</script>

<template>
  <dialog ref="drawer" class="drawer-dialog" :aria-label="title" @click.self="close" @close="$emit('close')">
    <div class="drawer-content">
      <header>
        <h2>{{ title }}</h2>
        <button type="button" aria-label="Pencereyi kapat" @click="close"><BaseIcon name="close" :size="22" /></button>
      </header>
      <slot />
      <div v-if="$slots.actions" class="drawer-actions"><slot name="actions" /></div>
    </div>
  </dialog>
</template>

<style scoped>
.drawer-dialog { position: fixed; inset: 0 0 0 auto; width: min(420px, 100%); height: 100dvh; max-width: 100%; max-height: 100dvh; margin: 0; border: 0; border-inline-start: 1px solid var(--color-border); padding: 0; overflow: auto; overscroll-behavior: contain; box-shadow: var(--shadow-panel); }
.drawer-dialog::backdrop { background: #0005; }
.drawer-content { min-height: 100%; background: white; padding: 16px; }
header { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 12px; }
h2 { margin: 0; font-size: 19px; }
header button { display: grid; place-items: center; width: 40px; height: 40px; border: 0; background: white; }
.drawer-actions { position: sticky; bottom: 0; margin-top: 12px; padding: 10px 0 0; background: white; }
</style>
