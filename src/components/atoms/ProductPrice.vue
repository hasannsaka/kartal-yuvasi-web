<script setup lang="ts">
import { formatPrice, getCatalogDiscount, isValidPrice } from '../../data/money'
import { computed } from 'vue'

const props = defineProps({
  price: { type: Number, required: true },
  oldPrice: Number,
  priceFrom: Boolean
})

const discount = computed(() => getCatalogDiscount(props.price, props.oldPrice))
const discountLabel = computed(() => {
  if (discount.value === undefined) return ''
  const whole = Math.round(discount.value)
  if (whole === 0) return '<%1'
  if (whole === 100) return '<%100'
  return '%' + whole
})
</script>

<template>
  <div class="price-container">
    <span v-if="priceFrom && isValidPrice(price)" class="price-from">Başlangıç fiyatı</span>

    <div class="prices">

      <span v-if="discount !== undefined && oldPrice !== undefined" class="old-price">
        {{ formatPrice(oldPrice) }}
      </span>

      <span :class="{ 'sale-price': discount !== undefined }">
        {{ isValidPrice(price) ? formatPrice(price) : 'Fiyat bilgisi yok' }}
      </span>

    </div>

    <div v-if="discount !== undefined" class="discount">
      {{ discountLabel }} İndirim
    </div>

  </div>
</template>

<style scoped>
.prices {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  font-size: 17px;
  font-weight: 700;
}

.price-from { font-size: 12px; color: #555; }

.old-price {
  color: #999999;
  text-decoration: line-through;
}

.sale-price {
  color: #d71920;
}

.discount {
  color: #d71920;
  font-size: 13px;
  margin-top: 16px;
}
</style>
