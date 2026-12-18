<script setup lang="ts">
import { formatPrice } from '../../data/money'
import { computed } from 'vue'

const props = defineProps({
  price: { type: Number, required: true },
  oldPrice: Number,
  priceFrom: Boolean
})

const discount = computed(() => {
  if (!props.oldPrice) return 0

  return Math.round(
    (1 - props.price / props.oldPrice) * 100
  )
})
</script>

<template>
  <div class="price-container">
    <span v-if="priceFrom" class="price-from">Başlangıç fiyatı</span>

    <div class="prices">

      <span v-if="oldPrice" class="old-price">
        {{ formatPrice(oldPrice) }}
      </span>

      <span :class="{ 'sale-price': oldPrice }">
        {{ formatPrice(price) }}
      </span>

    </div>

    <div v-if="oldPrice" class="discount">
      %{{ discount }} İndirim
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
