<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { validEmail } from '~/composables/useFormValidation'
import GiftCardArtwork from '../molecules/GiftCardArtwork.vue'
import { giftCardArtwork } from '../../data/giftCardArtwork'
import { demoGiftAmounts } from '../../data/serviceScenarios'
import { formatPrice } from '../../data/money'
import { informationLink } from '../../data/serviceNavigation'
import { useCartStore } from '../../stores/cart'

const cart = useCartStore()
const amount = ref('')
const sender = ref('')
const recipient = ref('')
const email = ref('')
const delivery = ref('')
const note = ref('')
const added = ref(false)
const error = ref('')
const minimumDate = ref('')
const selectedAmount = computed(() => demoGiftAmounts.find(option => option.id === amount.value))

function today() {
  const date = new Date()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

onMounted(() => { minimumDate.value = today() })

function resetConfirmation() {
  added.value = false
  error.value = ''
}

function addDemoCard() {
  if (added.value) return
  if (!selectedAmount.value) { error.value = 'Hediye kartı tutarını seçin.'; return }
  if (!sender.value || !recipient.value || !validEmail(email.value)) {
    error.value = 'Göndereni, alıcıyı ve geçerli bir e-posta adresini girin.'
    return
  }
  if (!delivery.value || delivery.value < today()) {
    error.value = 'Gönderim tarihi bugün veya daha sonrası olmalı.'
    return
  }
  if (cart.items.length >= 100) { error.value = 'Sepet dolu. Yeni kart eklemek için bir ürün kaldırın.'; return }
  cart.addItem({
    id: 'demo-gift-' + amount.value,
    name: 'Hediye Kartı · ' + selectedAmount.value.name,
    image: giftCardArtwork.card.src,
    price: Number(amount.value),
    giftCard: true,
    giftDelivery: { sender: sender.value, recipient: recipient.value, email: email.value, date: delivery.value, note: note.value },
  })
  added.value = true
}
</script>

<template>
    <section class="gift-demo">
      <div class="gift-content">
        <div class="gift-intro">
          <h1>Kartal Atölye Hediye Kartı</h1>
          <p>Kendin veya sevdiklerin için bir tutar seç ve Kartal Atölye hediye kartını sepetine ekle.</p>
          <GiftCardArtwork :card="giftCardArtwork.card" :logo="giftCardArtwork.logo" :amount="selectedAmount ? formatPrice(Number(amount)) : ''" />
        </div>
        <form class="gift-form" aria-describedby="gift-demo-description" novalidate @input="resetConfirmation" @submit.prevent="addDemoCard">
          <fieldset class="gift-amounts">
            <legend>Hediye kartını hazırlamak için aşağıdaki tutarlardan birini seç:</legend>
            <div class="gift-amount-options">
              <button v-for="option in demoGiftAmounts" :key="option.id" type="button" :data-amount="option.id"
                :aria-pressed="amount === option.id" @click="amount = option.id; resetConfirmation()">{{ formatPrice(Number(option.id)) }}</button>
            </div>
          </fieldset>
          <p id="gift-demo-description" class="gift-demo-description">Kart tutarını seçip tasarımı önizleyin.</p>
          <div class="gift-fields">
            <label>Hediye eden <input v-model.trim="sender" name="gift-sender" maxlength="80" required></label>
            <label>Hediye edilecek kişi <input v-model.trim="recipient" name="gift-recipient" maxlength="80" required></label>
            <label>Alıcının e-posta adresi <input v-model.trim="email" name="gift-email" type="email" maxlength="254" required></label>
            <label>E-posta gönderim tarihi <input v-model="delivery" name="gift-date" type="date" :min="minimumDate" required></label>
            <label class="gift-note">Mesaj (isteğe bağlı) <textarea v-model.trim="note" name="gift-note" maxlength="300" rows="3" /></label>
          </div>
          <div class="gift-notices">
            <p class="gift-terms">Demo teslimat bilgileri sepet ve siparişte görünür. E-posta gönderimi simüle edilir. <RouterLink :to="informationLink('gift-card-aydinlatma-metni')">Hediye kartı bilgileri</RouterLink>.</p>
          </div>
          <button class="gift-primary" type="submit" :disabled="added">SEPETE EKLE</button>
          <p v-if="error" class="gift-confirmation" role="alert">{{ error }}</p>
          <p v-if="added" class="gift-confirmation" role="status">Örnek kart sepete eklendi. <RouterLink :to="{ name: 'cart' }">Sepet özetini aç</RouterLink></p>
        </form>
      </div>
    </section>
</template>

<style scoped>
:global(html:has(.gift-demo)) { scrollbar-width: auto; scrollbar-color: auto; }
:global(html:has(.gift-demo)::-webkit-scrollbar) { width: 4px; }
:global(html:has(.gift-demo)::-webkit-scrollbar-thumb) { background: #999; border-radius: 4px; }
.gift-demo { position: relative; isolation: isolate; background: #000; color: white; padding: 100px 20px 100px; overflow: hidden; }
.gift-demo::before {
  content: ''; position: absolute; z-index: -1; inset: 0;
  background: radial-gradient(ellipse at 25% 5%, #292929 0%, transparent 48%);
}
.gift-content { width: min(100%, 718px); margin-inline: auto; }
.gift-intro { text-align: center; margin-bottom: 58px; }
.gift-intro h1 { font-size: 30px; font-weight: 700; line-height: 36px; margin: 0 0 24px; text-transform: uppercase; }
.gift-intro p { max-width: 640px; min-height: 40px; margin: 0 auto 56px; font-size: 16px; line-height: 20px; }
.gift-form { display: grid; gap: 22px; }
.gift-amounts { min-width: 0; margin: 0; padding: 0; border: 0; }
.gift-amounts legend { padding: 0; margin-bottom: 18px; font-size: 16px; line-height: 24px; }
.gift-amount-options { display: flex; justify-content: space-between; }
.gift-amount-options button { min-height: 42px; padding: 4px 16px; border: 1px solid transparent; background: transparent; color: #fff; font-size: 16px; font-weight: 400; line-height: 24px; }
.gift-amount-options button:hover { border-color: #bdbdbd; }
.gift-amount-options button[aria-pressed="true"] { background: #272727; border-color: #f3f3f3; }
.gift-amount-options button:focus-visible, .gift-primary:focus-visible { outline: 2px solid #e0adad; outline-offset: 4px; }
.gift-demo-description { margin: 8px 0 0; color: #c94b4b; font-size: 14px; line-height: 19px; }
.gift-fields { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px 30px; }
.gift-note { grid-column: 1 / -1; margin-top: -6px; }
.gift-fields label { display: grid; min-width: 0; gap: 4px; color: #bdbdbd; font-size: 13px; line-height: 24px; text-transform: uppercase; }
.gift-fields :is(input, textarea) { width: 100%; min-width: 0; min-height: 44px; padding: 8px 12px; border: 1px solid white; border-radius: 0; background: white; color: black; font: inherit; font-size: 15px; }
.gift-fields :is(input, textarea):focus-visible { outline: 2px solid #e0adad; outline-offset: 2px; }
.gift-notices { display: grid; gap: 16px; margin: -6px 0 32px; }
.gift-terms { margin: 0; color: #fff; font-size: 15px; line-height: 19.5px; }
.gift-terms::before { content: '* '; color: #e46868; }
.gift-primary { justify-self: center; width: min(100%, 325px); min-height: 44px; padding: 6px 14px; border: 1px solid white; background: white; color: #000; font-size: 18px; line-height: 28px; font-weight: var(--font-weight-bold); }
.gift-primary:disabled { opacity: 1; cursor: not-allowed; }
.gift-confirmation { margin: 0; text-align: center; }
.gift-notices a, .gift-confirmation a { color: inherit; text-decoration: underline; }
@media (max-width: 680px) {
  .gift-demo { padding-top: 120px; }
  .gift-intro { margin-bottom: 58px; }
  .gift-intro h1 { max-width: 340px; margin-inline: auto; }
  .gift-intro p { min-height: 80px; }
  .gift-demo-description { margin-top: 8px; }
  .gift-amounts legend { min-height: 48px; }
  .gift-amount-options { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px 12px; }
  .gift-amount-options button { padding-inline: 4px; }
  .gift-fields { grid-template-columns: minmax(0, 1fr); }
  .gift-notices { margin-bottom: 44px; }
}
@media (max-width: 360px) {
  .gift-amount-options button { font-size: 14px; }
}
</style>
