<script setup lang="ts">
import { ref } from 'vue'
import BaseIcon from '../atoms/BaseIcon.vue'

defineProps<{ saved: boolean }>()
const emit = defineEmits<{ toggleFavorite: [] }>()
const stores = ref<HTMLDialogElement | null>(null)
</script>

<template>
  <div class="product-actions">
    <button type="button" @click="stores?.showModal()"><BaseIcon name="pin" :size="18" /> Mağazada Bul</button>
    <button type="button" :aria-pressed="saved" @click="emit('toggleFavorite')">
      <BaseIcon name="heart" :size="18" /> {{ saved ? 'Favorilerimden Çıkar' : 'Favorilerime Ekle' }}
    </button>
    <dialog ref="stores" class="store-dialog" aria-labelledby="store-dialog-title" @click.self="stores?.close()">
      <h2 id="store-dialog-title">Mağazada Bul</h2>
      <p>Mağaza stok bilgisi bu eğitim kataloğunda yer almıyor.</p>
      <RouterLink :to="{ name: 'stores' }" @click="stores?.close()">Satış noktalarına git</RouterLink>
      <form method="dialog"><button>Kapat</button></form>
    </dialog>
  </div>
</template>

<style scoped>
.product-actions { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; margin-top: 8px; }
.product-actions button { display: flex; align-items: center; justify-content: center; gap: 6px; min-height: 44px; padding: 6px; border: 1px solid #929292; background: white; font-size: 13px; font-weight: 700; }
.product-actions > button[aria-pressed] { text-transform: uppercase; }
.product-actions > button:hover { background: #f5f5f5; }
.product-actions button[aria-pressed='true'] { border-color: #222; background: #f3f3f3; }
.product-actions svg { flex: none; }
.store-dialog { width: min(390px, calc(100% - 32px)); border: 1px solid #555; padding: 20px; }
.store-dialog::backdrop { background: #0008; }
.store-dialog h2 { margin: 0; font-size: 20px; }
.store-dialog a { text-decoration: underline; }
.store-dialog form { margin-top: 14px; }
</style>
