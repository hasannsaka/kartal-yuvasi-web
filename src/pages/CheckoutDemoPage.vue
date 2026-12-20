<script setup lang="ts">
import { useDemoStore } from '../stores/demo'
import BaseSelect from '../components/atoms/BaseSelect.vue'
import { computed, ref, watch } from 'vue'
import DemoNotice from '../components/atoms/DemoNotice.vue'
import CartTotals from '../components/molecules/CartTotals.vue'
import GiftDeliveryDetails from '../components/molecules/GiftDeliveryDetails.vue'
import { useCartStore } from '../stores/cart'
import { useAuthStore } from '../stores/auth'
import { useCheckoutStore } from '../stores/checkout'
import { formatPrice, toCents } from '../data/money'
import type { Address, Order } from '~/types/commerce'

const route = useRoute()
const cart = useCartStore()
const demo = useDemoStore()
const auth = useAuthStore()
const checkout = useCheckoutStore()
const { error, busy, submit } = useFormValidation()
const { data: savedAddresses, loading: loadingAddresses, error: addressError, refresh: refreshAddresses } =
  useUserData(() => auth.uid ? auth.addresses() : Promise.resolve([]), [] as Address[])
const isSummary = computed(() => route.name === 'checkout-summary')
const isPayment = computed(() => route.name === 'checkout-payment')
const title = computed(() => isSummary.value ? 'Sipariş onayı' : isPayment.value ? 'Ödeme' : 'Adres ve kargo')
const deliveryReady = computed(() => cart.digitalOnly || checkout.validAddress)
const shippingPrice = computed(() => cart.digitalOnly ? 0 : checkout.shippingPrice)
const orderTotal = computed(() => (toCents(cart.finalPrice) + toCents(shippingPrice.value)) / 100)
const giftCards = computed(() => cart.items.filter(item => item.giftDelivery))
const confirmedGiftCards = computed(() => checkout.order?.items.filter(item => item.giftDelivery) ?? [])
const orderId = ref('')
const selected = ref('')
watch(selected, id => {
  const address = savedAddresses.value.find(item => item.id === id)
  if (address) checkout.address = { ...address }
})
watch(() => route.name, () => { error.value = '' })
useSeoMeta({ title, robots: 'noindex' })

function next() {
  if (!deliveryReady.value) { error.value = 'Tüm adres alanlarını doldurun ve beş haneli posta kodu girin.'; return }
  checkout.order = undefined
  return navigateTo('/c/payment')
}
function review() {
  if (!checkout.payment) { error.value = 'Bir örnek ödeme yöntemi seçin.'; return }
  return navigateTo('/c/order-summary')
}
async function complete() {
  if (!deliveryReady.value || !checkout.payment || !cart.items.length || checkout.order) return
  orderId.value ||= crypto.randomUUID()
  const order: Order = {
    id: orderId.value, createdAt: Date.now(), total: orderTotal.value,
    status: 'confirmed', shipping: cart.digitalOnly ? 'digital' : checkout.shipping,
    ...(cart.digitalOnly ? {} : { address: { ...checkout.address } }),
    ...(cart.couponDiscount ? { coupon: { code: cart.couponCode, discount: cart.couponDiscount } } : {}),
    items: JSON.parse(JSON.stringify(cart.items)),
  }
  if (await submit(async () => { if (auth.uid) await auth.saveOrder(order) }, 'Sipariş kaydedilemedi. Yeniden deneyin.')) {
    checkout.order = order
    demo.hasCheckoutPreview = true
    checkout.payment = ''
    cart.clearCart()
  }
}
</script>

<template>
    <div class="checkout-demo">
      <h1>{{ title }}</h1>
      <DemoNotice>Bu işlem için kart bilgisi gerekmez.</DemoNotice>
      <section v-if="isSummary && checkout.order" class="market-panel">
        <h2>Siparişiniz onaylandı</h2>
        <p role="status">{{ checkout.order.id }}</p>
        <p>{{ formatPrice(checkout.order.total) }}</p>
        <ul v-if="confirmedGiftCards.length" class="market-list">
          <li v-for="item in confirmedGiftCards" :key="item.id">
            {{ item.name }} <GiftDeliveryDetails v-if="item.giftDelivery" :delivery="item.giftDelivery" />
          </li>
        </ul>
        <NuxtLink v-if="auth.uid" class="market-link" :to="'/hesabim/siparisler/' + checkout.order.id">Sipariş detayına git</NuxtLink>
        <NuxtLink v-else class="market-link" to="/">Alışverişe devam et</NuxtLink>
      </section>
      <section v-else-if="!cart.items.length" class="market-panel">
        <p>Sepetiniz boş.</p><NuxtLink class="market-link" to="/c/cart-summary">Sepete dön</NuxtLink>
      </section>
      <div v-else class="checkout-grid">
        <section class="market-panel">
          <template v-if="(isPayment || isSummary) && !deliveryReady">
            <p>Teslimat adresi ve kargo yöntemini seçin.</p>
            <NuxtLink class="market-link" to="/c/delivery">Teslimata dön</NuxtLink>
          </template>
          <template v-else-if="isSummary">
            <ul class="market-list">
              <li v-for="item in cart.items" :key="item.id">
                {{ item.name }} × {{ item.quantity }}
                <GiftDeliveryDetails v-if="item.giftDelivery" :delivery="item.giftDelivery" />
              </li>
            </ul>
            <p v-if="!cart.digitalOnly">{{ checkout.address.name }} · {{ checkout.address.district }} / {{ checkout.address.city }}</p>
            <p>{{ cart.digitalOnly ? 'Dijital teslimat' : checkout.shipping === 'express' ? 'Hızlı kargo' : 'Standart kargo' }} · {{ checkout.payment || 'Ödeme yöntemi seçilmedi' }}</p>
            <button v-if="checkout.payment" class="market-button" type="button" :disabled="busy" @click="complete">Siparişi onayla</button>
            <NuxtLink v-else class="market-link" to="/c/payment">Ödeme yöntemini seç</NuxtLink>
          </template>
          <form v-else-if="isPayment" class="market-form" @submit.prevent="review">
            <label>Örnek ödeme yöntemi
              <BaseSelect v-model="checkout.payment">
                <option value="">Seçiniz</option><option>Simüle kart</option><option>Simüle havale</option>
              </BaseSelect>
            </label>
            <button class="market-button">Sipariş özetine geç</button>
          </form>
          <form v-else-if="cart.digitalOnly" class="market-form digital-delivery" @submit.prevent="next">
            <h2>Dijital teslimat</h2>
            <p>Hediye kartlarınız için örnek e-posta teslimatı planlandı.</p>
            <ul class="market-list">
              <li v-for="item in giftCards" :key="item.id">
                {{ item.name }} <GiftDeliveryDetails v-if="item.giftDelivery" :delivery="item.giftDelivery" />
              </li>
            </ul>
            <button class="market-button">Ödemeye geç</button>
          </form>
          <form v-else class="market-form address-fields" novalidate @submit.prevent="next">
            <template v-if="auth.uid">
              <p v-if="loadingAddresses" class="address-wide" role="status">Kayıtlı adresler yükleniyor…</p>
              <p v-else-if="addressError" class="address-wide" role="alert">Kayıtlı adresler yüklenemedi. <button type="button" @click="refreshAddresses">Tekrar dene</button></p>
              <p v-else-if="!savedAddresses.length" class="address-wide">Kayıtlı adresiniz yok. Teslimat adresini aşağıya girebilirsiniz.</p>
              <label v-else class="address-wide">Kayıtlı adres
                <select v-model="selected"><option value="">Yeni adres</option><option v-for="item in savedAddresses" :key="item.id" :value="item.id">{{ item.label }}</option></select>
              </label>
            </template>
            <label>Alıcı<input v-model.trim="checkout.address.name" name="delivery-name" maxlength="80" required></label>
            <label>İl<input v-model.trim="checkout.address.city" name="delivery-city" maxlength="60" required></label>
            <label>İlçe<input v-model.trim="checkout.address.district" name="delivery-district" maxlength="60" required></label>
            <label class="address-wide">Açık adres<textarea v-model.trim="checkout.address.line" name="delivery-line" maxlength="300" required /></label>
            <label>Posta kodu<input v-model.trim="checkout.address.postalCode" name="delivery-postal-code" inputmode="numeric" maxlength="5" required></label>
            <label>Örnek kargo
              <select v-model="checkout.shipping"><option value="standard">Standart · ücretsiz</option><option value="express">Hızlı · 79 TL</option></select>
            </label>
            <button class="market-button">Ödemeye geç</button>
          </form>
          <p v-if="error" class="market-error" role="alert">{{ error }}</p>
        </section>
        <aside class="market-panel">
          <h2>Sepet tutarı</h2>
          <CartTotals :total-price="cart.totalPrice" :campaign-discount="cart.campaignDiscount" :coupon-discount="cart.couponDiscount" :final-price="cart.finalPrice" />
          <p v-if="!cart.digitalOnly">Kargo · {{ formatPrice(shippingPrice) }}</p>
          <strong>Sipariş toplamı · {{ formatPrice(orderTotal) }}</strong>
        </aside>
      </div>
    </div>
</template>

<style scoped>
.checkout-demo { max-width: 1100px; margin: 0 auto; padding: 24px 16px 56px; }
.checkout-grid { display: grid; grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); gap: 16px; }
.checkout-demo > h1 { margin: 0 0 14px; }
.checkout-grid > .market-panel { margin-block: 0; }
.address-fields { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.address-wide, .address-fields > button { grid-column: 1 / -1; }
@media (max-width: 650px) { .checkout-grid { grid-template-columns: minmax(0, 1fr); } }
</style>
