<script setup lang="ts">
import { formatPrice as price } from '../../data/money'
defineProps<{ totalPrice: number; campaignDiscount: number; couponDiscount: number; finalPrice: number }>()
</script>

<template>
  <dl class="totals">
    <div class="price-row"><dt>Ara Tutar</dt><dd>{{ price(totalPrice) }}</dd></div>
    <div v-if="campaignDiscount > 0" class="price-row discount"><dt>Kampanya</dt><dd>−{{ price(campaignDiscount) }}</dd></div>
    <div v-if="couponDiscount > 0" class="price-row discount"><dt>Kupon</dt><dd>−{{ price(couponDiscount) }}</dd></div>
    <div class="price-row total"><dt>Toplam</dt><dd>{{ price(finalPrice) }}</dd></div>
  </dl>
</template>

<style scoped>
.totals { margin: 0; }
.price-row { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 5px 12px; margin-bottom: 15px; }
.price-row dd { margin: 0; font-weight: 700; }
.discount { color: #a3421c; }
.total { margin-top: 20px; padding-top: 12px; border-top: 1px solid #ddd; font-size: 18px; font-weight: 700; }
</style>
