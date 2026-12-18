<script setup lang="ts">
import { ref } from 'vue'
import BaseIcon from '../atoms/BaseIcon.vue'

defineProps({
  product: { type: Object, required: true }
})

const sizeGuide = ref<HTMLDialogElement | null>(null)

function showSizeGuide() {
  sizeGuide.value?.showModal()
}

defineExpose({ showSizeGuide })
</script>

<template>
  <section class="product-information" aria-label="Ürün bilgileri">
    <ul v-if="product.licensed || product.domestic || product.materialType" class="product-facts">
      <li v-if="product.licensed"><BaseIcon name="star" :size="22" />Lisanslı Ürün</li>
      <li v-if="product.domestic"><BaseIcon name="factory" :size="22" />Yerli Üretim</li>
      <li v-if="product.materialType && product.materialType !== product.material"><BaseIcon name="fabric" :size="22" />{{ product.materialType }}</li>
    </ul>

    <details v-if="product.material || product.care?.length" open class="product-care">
      <summary>
        İçerik ve Bakım
        <BaseIcon name="plus" class="expand-icon" :size="16" />
        <BaseIcon name="minus" class="collapse-icon" :size="16" />
      </summary>
      <ul>
        <li v-if="product.material"><BaseIcon name="fabric" :size="20" />{{ product.material }}</li>
        <li v-for="instruction in product.care" :key="instruction"><BaseIcon name="fabric" :size="20" />{{ instruction }}</li>
      </ul>
    </details>
    <details v-if="product.description && !product.licensed">
      <summary>Ürün açıklaması</summary>
      <p>{{ product.description }}</p>
    </details>

    <dialog v-if="product.sizes?.length" ref="sizeGuide" class="size-dialog" aria-labelledby="size-guide-title" @click.self="sizeGuide?.close()">
      <h2 id="size-guide-title">Beden Tablosu</h2>
      <table>
        <caption>{{ product.name }}</caption>
        <thead><tr><th scope="col">Beden seçenekleri</th></tr></thead>
        <tbody><tr v-for="size in product.sizes" :key="size"><td>{{ size }}</td></tr></tbody>
      </table>
      <p>Bu ürün için ayrıntılı ölçü bilgisi katalogda yer almıyor.</p>
      <form method="dialog"><button>Kapat</button></form>
    </dialog>
  </section>
</template>

<style scoped>
.product-information { margin: 20px 0 4px; font-size: 14px; }
.product-facts { display: flex; flex-wrap: wrap; gap: 12px 20px; padding: 0; margin: 0 0 18px; list-style: none; }
.product-facts li { display: grid; justify-items: center; align-content: start; gap: 4px; min-width: 72px; color: #555; }
details { border-bottom: 1px solid #ddd; }
summary { padding: 12px 0; cursor: pointer; font-weight: 700; }
.product-care { border-block: 1px solid #e5e5e5; }
.product-care summary { display: flex; justify-content: space-between; align-items: center; gap: 8px; list-style: none; }
.product-care summary::-webkit-details-marker { display: none; }
.product-care[open] .expand-icon, .product-care:not([open]) .collapse-icon { display: none; }
.product-care ul { display: grid; gap: 10px; padding: 4px 0 20px; margin: 0; list-style: none; }
.product-care li { display: flex; align-items: flex-start; gap: 10px; }
.product-care li svg { flex: none; color: #555; }
.product-information p { margin: 8px 0 12px; line-height: 1.5; }
.size-dialog { width: min(420px, calc(100% - 32px)); max-height: 80vh; border: 1px solid #555; padding: 20px; }
.size-dialog::backdrop { background: #0008; }
.size-dialog h2 { margin-top: 0; font-size: 20px; }
.size-dialog table { width: 100%; border-collapse: collapse; }
.size-dialog caption { text-align: start; margin-bottom: 8px; }
.size-dialog th, .size-dialog td { border: 1px solid #ddd; padding: 5px 8px; text-align: start; }
.size-dialog button { padding: 8px 14px; border: 1px solid #222; background: white; }
</style>
