<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import BaseIcon from '../atoms/BaseIcon.vue'

defineProps({ id: String, label: String })
const emit = defineEmits(['close'])
const dialog = ref<HTMLDialogElement | null>(null)

onMounted(() => dialog.value?.showModal())
onBeforeUnmount(() => dialog.value?.close())
</script>

<template>
  <dialog :id="id" ref="dialog" class="store-dialog" :aria-label="label" @cancel.prevent="emit('close')" @click.self="emit('close')">
    <section class="store-dialog-panel">
      <button class="store-dialog-close" type="button" :aria-label="label + ' panelini kapat'" @click="emit('close')">
        <BaseIcon name="close" :size="22" />
      </button>
      <slot />
    </section>
  </dialog>
</template>

<style scoped>
.store-dialog { position: fixed; inset: 0; width: 100%; height: 100%; max-width: none; max-height: none; margin: 0; padding: 0; border: 0; background: transparent; }
.store-dialog::backdrop { background: rgb(0 0 0 / 32%); }
.store-dialog-panel { position: relative; width: min(var(--panel-width, 416px), calc(100% - 24px)); max-height: calc(100dvh - 24px); margin: 12px 12px 0 auto; padding: var(--panel-padding, 28px 36px); overflow: auto; overscroll-behavior: contain; background: white; color: var(--color-black); }
.store-dialog-close { position: absolute; inset: 10px 10px auto auto; display: grid; place-items: center; width: 40px; height: 40px; padding: 0; border: 0; background: transparent; color: inherit; }
:global(body:has(.store-dialog[open])) { overflow: hidden; }
@media (max-width: 600px) {
  .store-dialog-panel { margin-inline: auto; padding: var(--panel-mobile-padding, 24px); }
  .store-dialog-close { inset: 4px 4px auto auto; }
}
</style>
