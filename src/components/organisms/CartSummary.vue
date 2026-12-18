<script setup lang="ts">
import { useCartStore } from '../../stores/cart'
import { ref } from 'vue'
import CartTotals from '../molecules/CartTotals.vue'

const cart = useCartStore()
const showCoupon = ref(false)
const coupon = ref('')
const couponMessage = ref('')
</script>

<template>
  <aside class="summary">

    <CartTotals :total-price="cart.totalPrice" :campaign-discount="cart.campaignDiscount" :final-price="cart.finalPrice" />
    <RouterLink class="confirm" :to="{ name: 'checkout-delivery' }">SEPETİ ONAYLA</RouterLink>

    <div class="coupon">

      <button
        class="coupon-toggle"
        @click="showCoupon = !showCoupon"
      >
        İndirim Kodu
        <span>{{ showCoupon ? '−' : '+' }}</span>
      </button>

      <div v-if="showCoupon" class="coupon-input">

        <input
          v-model="coupon"
          placeholder="İndirim kodunuz"
        />

        <button
          :disabled="!coupon.trim()"
          @click="couponMessage = 'Eğitim kataloğunda tanımlı bir kupon bulunamadı.'"
        >
          Uygula
        </button>

        <p v-if="couponMessage">
          {{ couponMessage }}
        </p>

      </div>

    </div>

    <div class="help">
      <p>Yardıma mı ihtiyacınız var?</p>
      <p>Müşteri Destek Hattı: 0850 399 1903</p>
      <RouterLink :to="{ name: 'help' }">Yardım ve mağaza bağlantıları</RouterLink>
    </div>

  </aside>
</template>

<style scoped>
.summary {
  border-top: 1px solid var(--control-border);
  background: white;
  padding: 28px 16px 20px;
  font-size: 14px;
}

.confirm {
  display: block;
  text-align: center;
  width: 100%;
  padding: 15px;
  background: var(--color-action);
  color: white;
  border: none;
  font-weight: bold;
  cursor: pointer;
}

.confirm:disabled {
  opacity: 0.5;
  cursor: default;
}

.coupon {
  border-top: 1px solid #cccccc;
  margin-top: 25px;
  padding: 15px 0;
}

.coupon-toggle {
  display: flex;
  justify-content: space-between;
  width: 100%;
  border: none;
  background: transparent;
  font-weight: bold;
  cursor: pointer;
}

.coupon-input {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-top: 15px;
}

.coupon-input input {
  min-width: 0;
  flex: 1;
  padding: 10px;
  border: 1px solid #cccccc;
}

.coupon-input button {
  background: #212529;
  color: white;
  border: none;
  padding: 10px;
  cursor: pointer;
}

.help {
  margin-top: 35px;
  font-size: 13px;
  line-height: 1.6;
}
</style>
