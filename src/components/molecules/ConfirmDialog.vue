<script setup lang="ts">
import { ref } from 'vue'
import BaseIcon from '../atoms/BaseIcon.vue'

defineProps({ title: { type: String, required: true } })
const emit = defineEmits(['confirm'])
const dialog = ref<HTMLDialogElement | null>(null)
defineExpose({ open: () => dialog.value?.showModal() })

function close() {
  dialog.value?.close()
}

function confirm() {
  close()
  emit('confirm')
}
</script>

<template>
  <dialog ref="dialog" class="confirm-modal" :aria-label="title" @click.self="close">
    <div class="modal-content">
      <button class="modal-close" type="button" aria-label="Onayı kapat" @click="close"><BaseIcon name="close" :size="20" /></button>
      <h2>{{ title }}</h2>
      <p><slot /></p>
      <div class="modal-buttons">
        <button class="modal-cancel" type="button" autofocus @click="close">İptal</button>
        <button class="modal-approve" type="button" @click="confirm">Onayla</button>
      </div>
    </div>
  </dialog>
</template>

<style scoped>
.confirm-modal { width: min(360px, calc(100% - 32px)); border: 1px solid #ccc; padding: 0; color: #222; }
.confirm-modal::backdrop { background: #0006; }
.modal-content { position: relative; padding: 20px; }
h2 { font-size: 17px; margin: 0 32px 12px 0; }
p { margin: 0 0 16px; line-height: 1.5; }
.modal-close { position: absolute; top: 8px; right: 8px; display: grid; place-items: center; width: 38px; height: 38px; border: 0; background: white; }
.modal-buttons { display: flex; justify-content: flex-end; gap: 10px; }
.modal-buttons button { min-height: 42px; padding: 8px 16px; border: 1px solid #222; background: white; font-weight: 600; }
.modal-buttons .modal-approve { border-color: var(--color-red); background: var(--color-red); color: white; }
</style>
