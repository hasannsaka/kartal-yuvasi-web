<script setup lang="ts">
import { computed, ref } from 'vue'
import { demoCoupon } from '../../data/coupons'
import { useCartStore } from '../../stores/cart'

const cart = useCartStore()
const error = ref('')
const applied = computed(() => cart.couponCode === demoCoupon.code && cart.couponDiscount > 0)

function apply() {
  error.value = cart.applyCoupon(demoCoupon.code)
}
</script>

<template>
  <section class="market-panel">
    <h1>Kuponlarım</h1>
    <article>
      <h2>%{{ demoCoupon.rate * 100 }} örnek alışveriş kuponu</h2>
      <p>Kod <strong>{{ demoCoupon.code }}</strong></p>
      <p>Ürün tutarına kampanya sonrası uygulanır. Hediye kartı, paket ve kargo ücreti indirime dahil değildir.</p>
      <button v-if="!applied" type="button" class="market-button" @click="apply">Sepetime uygula</button>
      <p v-else role="status">Kupon sepetinize uygulandı.</p>
      <p v-if="error && !applied" class="market-error" role="alert">{{ error }}</p>
      <NuxtLink v-if="cart.totalQuantity" class="market-link" to="/c/cart-summary">Sepete git</NuxtLink>
      <NuxtLink v-else class="market-link" to="/">Alışverişe devam et</NuxtLink>
    </article>
  </section>
</template>
