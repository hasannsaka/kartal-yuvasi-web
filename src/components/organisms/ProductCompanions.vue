<script setup lang="ts">
import type { PropType } from 'vue'
import type { Product } from '~/types/commerce'
import { ref } from 'vue'
import ProductPrice from '../atoms/ProductPrice.vue'
import { productLocation } from '../../data/productRoutes'
import { useCartStore } from '../../stores/cart'

defineProps({ products: { type: Array as PropType<Product[]>, required: true } })
const cart = useCartStore()
const lastAdded = ref('')

function add(product: Product) {
  const { id, name, price, image, slug } = product
  cart.addItem({ id, name, price, image, slug, basePrice: price, printFee: 0 })
  lastAdded.value = name + ' sepete eklendi.'
}
</script>

<template>
  <section v-if="products.length" class="companions" aria-labelledby="companion-title">
    <h2 id="companion-title">Bu Ürünle Beraber Satılanlar</h2>
    <ul>
      <li v-for="product in products" :key="product.id">
        <RouterLink class="companion-image" :to="productLocation(product)" tabindex="-1">
          <img :src="product.image" alt="" loading="lazy" />
        </RouterLink>
        <div>
          <RouterLink class="companion-name" :to="productLocation(product)">{{ product.name }}</RouterLink>
          <ProductPrice :price="product.price" :old-price="product.oldPrice" />
        </div>
        <button type="button" :aria-label="product.name + ' sepete ekle'" @click="add(product)">Sepete Ekle</button>
      </li>
    </ul>
    <p v-if="lastAdded" role="status">{{ lastAdded }}</p>
  </section>
</template>

<style scoped>
.companions { margin-top: 20px; border-top: 1px solid #ddd; }
.companions h2 { margin: 12px 0; font-size: 17px; }
.companions ul { list-style: none; display: grid; grid-template-columns: repeat(2, minmax(0, 145px)); gap: 8px; margin: 0; padding: 0; }
.companions li { display: grid; grid-template-rows: auto 1fr auto; gap: 7px; padding: 8px; border: 1px solid #e3e3e3; border-radius: 6px; }
.companion-image { aspect-ratio: 1; background: #f4f4f4; }
.companion-image img { width: 100%; height: 100%; object-fit: contain; }
.companion-name { display: block; font-size: 12px; overflow-wrap: anywhere; }
.companions button { min-height: 36px; padding: 4px 6px; border: 1px solid #222; background: white; font-size: 12px; font-weight: 700; }
.companions p { font-size: 13px; }
</style>
