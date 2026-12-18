<script setup lang="ts">
import BaseCheckbox from '../atoms/BaseCheckbox.vue'
import { ref } from 'vue'

defineProps({
  name: { type: String, required: true },
  price: { type: String, required: true }
})

const emit = defineEmits(['add'])
const dialog = ref<HTMLDialogElement | null>(null)
const selected = ref(false)

function open() {
  selected.value = false
  dialog.value?.showModal()
}

function add() {
  if (!selected.value) return
  emit('add')
  dialog.value?.close()
}

defineExpose({ open })
</script>

<template>
  <dialog ref="dialog" aria-label="Hediye Paketi" @click.self="dialog?.close()">
    <h2>Hediye Paketi</h2>
    <label>
      <BaseCheckbox v-model="selected" />
      <span>{{ name }}</span>
      <strong>{{ price }}</strong>
    </label>
    <div class="gift-dialog-actions">
      <button type="button" @click="dialog?.close()">Kapat</button>
      <button type="button" :disabled="!selected" @click="add">Ekle</button>
    </div>
  </dialog>
</template>

<style scoped>
dialog { width: min(420px, calc(100% - 32px)); border: 1px solid #555; padding: 18px; }
dialog::backdrop { background: #0008; }
h2 { margin: 0 0 14px; font-size: 20px; }
label { display: flex; align-items: center; gap: 8px; padding: 10px; border: 1px solid #ddd; }
label strong { margin-inline-start: auto; white-space: nowrap; }
.gift-dialog-actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 12px; }
button { padding: 8px 12px; border: 1px solid #222; background: white; }
button:last-child { background: #222; color: white; }
button:disabled { opacity: .5; cursor: default; }
</style>
