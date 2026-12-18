<script setup lang="ts">
import { computed, ref } from 'vue'
import ServiceSelect from '../components/molecules/ServiceSelect.vue'
import GiftCardArtwork from '../components/molecules/GiftCardArtwork.vue'
import MainTemplate from '../components/templates/MainTemplate.vue'
import { demoGiftAmounts } from '../data/serviceScenarios'
import { giftCardArtwork } from '../data/giftCardArtwork'
import { formatPrice } from '../data/money'
import { informationLink } from '../data/serviceNavigation'
import { useCartStore } from '../stores/cart'

const giftBackground = `url("${giftCardArtwork.background}")`
const recipientOptions = [
  { id: 'self', name: 'Kendim için' },
  { id: 'sample', name: 'Örnek taraftara' }
]
const cart = useCartStore()
const amount = ref('')
const sender = ref('')
const recipient = ref('')
const email = ref('')
const delivery = ref('')
const note = ref('')
const senderOptions = [{ id: 'fan', name: 'Örnek taraftar' }, { id: 'club', name: 'Örnek taraftar grubu' }]
const emailOptions = [{ id: 'fan', name: 'taraftar@example.invalid' }, { id: 'guest', name: 'misafir@example.invalid' }]
const deliveryOptions = [{ id: 'instant', name: '20.12.2026 · Örnek tarih' }, { id: 'later', name: '24.12.2026 · Örnek tarih' }]
const notes = [{ id: 'none', name: 'Not ekleme' }, { id: 'support', name: 'İyi ki varsın, Kartal!' }]
const added = ref(false)
const label = computed(() => demoGiftAmounts.find(option => option.id === amount.value)?.name)

function resetConfirmation() {
  added.value = false
}

function addDemoCard() {
  if (!label.value || added.value) return
  cart.addItem({ id: 'demo-gift-' + amount.value, name: 'Demo Hediye Kartı · ' + label.value, price: Number(amount.value), giftCard: true })
  added.value = true
}
</script>

<template>
  <MainTemplate compact>
    <section class="gift-demo">
      <div class="gift-content">
        <div class="gift-intro">
          <h1>Hangi hediyeyi seçeceğine karar veremedin mi?</h1>
          <p>Kendin veya sevdiklerin için bir tutar seç ve Kartal Atölye hediye kartını sepetine ekle.</p>
          <GiftCardArtwork :amount="label ? formatPrice(Number(amount)) : ''" />
        </div>
        <form class="gift-form" aria-describedby="gift-demo-description" @submit.prevent="addDemoCard">
          <fieldset class="gift-amounts">
            <legend>Hediye kartını hazırlamak için aşağıdaki tutarlardan birini seç:</legend>
            <div class="gift-amount-options">
              <button v-for="option in demoGiftAmounts" :key="option.id" type="button" :data-amount="option.id"
                :aria-pressed="amount === option.id" @click="amount = option.id; resetConfirmation()">{{ formatPrice(Number(option.id)) }}</button>
            </div>
          </fieldset>
          <p id="gift-demo-description" class="gift-demo-description">Eğitim demosu. Hazır örneklerle bir hediye kartı oluşturup yerel sepette inceleyebilirsin.</p>
          <div class="gift-fields">
            <ServiceSelect v-model="sender" label="Hediye eden" placeholder="" :options="senderOptions" required @update:model-value="resetConfirmation" />
            <ServiceSelect v-model="recipient" class="gift-recipient" label="Hediye edilecek kişi" placeholder="" :options="recipientOptions" required @update:model-value="resetConfirmation" />
            <ServiceSelect v-model="email" class="gift-email" label="Hediye edilecek kişinin email adresi" placeholder="" :options="emailOptions" required @update:model-value="resetConfirmation" />
            <ServiceSelect v-model="delivery" class="gift-delivery" label="Email gönderim tarihi" placeholder="gg.aa.yyyy" :options="deliveryOptions" required @update:model-value="resetConfirmation" />
            <ServiceSelect v-model="note" class="gift-note" label="Mesaj" placeholder="" :options="notes" required @update:model-value="resetConfirmation" />
          </div>
          <div class="gift-notices">
            <p class="gift-privacy">Gönderen, alıcı, adres, tarih ve mesaj seçenekleri kurgusaldır. Kendin için bir örnek hazırlayabilir veya listedeki örnek alıcıyı seçebilirsin. Mesajsız devam etmek için “Not ekleme” seçeneğini kullan. Tarih alanı yalnızca örnek bir seçim gösterir. Formdaki seçimler sayfa yenilendiğinde sıfırlanır.</p>
            <p class="gift-terms">Sepete Ekle düğmesi yalnızca kartı ve seçtiğin tutarı bu tarayıcıdaki sepete ekler. Sepet özetinden kartı inceleyebilir ve kaldırabilirsin. Form seçimleri sepete aktarılmaz. Ödeme alınmaz, hediye kodu üretilmez ve e-posta gönderilmez. Ayrıntılar için <RouterLink :to="informationLink('gift-card-aydinlatma-metni')">Hediye kartı bilgileri</RouterLink> sayfasına bakabilirsin.</p>
          </div>
          <button class="gift-primary" type="submit" :disabled="!label || added">SEPETE EKLE</button>
          <p v-if="added" class="gift-confirmation" role="status">Örnek kart sepete eklendi. <RouterLink :to="{ name: 'cart' }">Sepet özetini aç</RouterLink></p>
        </form>
      </div>
    </section>
  </MainTemplate>
</template>

<style scoped>
:global(html:has(.gift-demo)) { scrollbar-width: auto; scrollbar-color: auto; }
:global(html:has(.gift-demo)::-webkit-scrollbar) { width: 4px; }
:global(html:has(.gift-demo)::-webkit-scrollbar-thumb) { background: #999; border-radius: 4px; }
.gift-demo { position: relative; isolation: isolate; background: #000; color: white; padding: 100px 20px 100px; overflow: hidden; }
.gift-demo::before {
  content: ''; position: absolute; z-index: -1; inset: 0;
  background: v-bind(giftBackground) center top / 100% auto no-repeat;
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
.gift-fields :deep(.service-select) { position: relative; gap: 4px; }
.gift-fields :deep(.service-select > span) { color: #777; font-size: 13px; font-weight: 400; line-height: 24px; text-transform: uppercase; }
.gift-fields :deep(.service-select > span)::before { content: '*'; color: #e46868; margin-inline-end: 4px; }
.gift-fields :deep(select) { appearance: none; height: 44px; border-radius: 0; padding-inline: 16px; color: #000; font-size: 15px; line-height: 16px; cursor: pointer; }
.gift-delivery :deep(select) { padding-inline-end: 40px; }
.gift-delivery::after {
  content: ''; position: absolute; inset: auto 14px 15px auto; width: 14px; height: 14px;
  background: center / contain no-repeat url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='%23171717' stroke-width='1.4'%3E%3Crect x='2' y='3.5' width='12' height='10' rx='1'/%3E%3Cpath d='M2 6.5h12M5 2v3m6-3v3'/%3E%3C/svg%3E");
  pointer-events: none;
}
.gift-fields :deep(select:focus-visible) { outline: 2px solid #e0adad; outline-offset: 2px; }
.gift-notices { display: grid; gap: 16px; margin: -6px 0 32px; }
.gift-privacy { margin: 0; color: #858585; font-size: 13px; line-height: 19px; }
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
