<script setup lang="ts">
import { computed, ref } from 'vue'
import OrderTimeline from '../components/molecules/OrderTimeline.vue'
import ServiceSelect from '../components/molecules/ServiceSelect.vue'
import ServiceTemplate from '../components/templates/ServiceTemplate.vue'
import { demoOrders } from '../data/serviceScenarios'
import { informationLink } from '../data/serviceNavigation'
import { useDemoStore } from '../stores/demo'

const demo = useDemoStore()
const selection = ref('')
const contact = ref('sample')
const result = ref<typeof demoOrders[number] | null>(null)
const contacts = [
  { id: 'sample', name: 'Örnek taraftar' },
  { id: 'guest', name: 'Örnek misafir' }
]
const choices = computed(() => demo.hasCheckoutPreview
  ? [{ id: 'preview', name: 'Bu oturumdaki sipariş önizlemesi', stage: 0 }, ...demoOrders]
  : demoOrders)

function showStatus() {
  result.value = choices.value.find(order => order.id === selection.value) ?? null
}
</script>

<template>
  <ServiceTemplate title="Sipariş Takip" directory="corporate" class="tracking-template">
    <section class="tracking-demo">
      <div class="tracking-intro">
        <p>Örnek siparişinizin hangi aşamada olduğunu bu sayfadan sorgulayabilirsiniz.</p>
        <p><strong>Eğitim demosu.</strong> Sorgulama, hazır sipariş ve iletişim profilleriyle çalışır. Gerçek sipariş numarası veya telefon bilgisi istenmez.</p>
        <p><RouterLink :to="informationLink('siparis-takip-aydinlatma-metni')">Demo takip verileri</RouterLink></p>
      </div>
      <form class="tracking-form" @submit.prevent="showStatus">
        <ServiceSelect v-model="selection" label="Örnek sipariş" :options="choices" required @update:model-value="result = null" />
        <ServiceSelect v-model="contact" label="Örnek iletişim profili" :options="contacts" required @update:model-value="result = null" />
        <button type="submit" class="service-action" :disabled="!selection || !contact">Sorgula</button>
      </form>
      <section v-if="result" class="service-panel tracking-result" aria-label="Takip sonucu">
        <h2 role="status">{{ result.name }}</h2>
        <p>{{ contacts.find(profile => profile.id === contact)?.name }}</p>
        <OrderTimeline :stage="result.stage" />
      </section>
    </section>
  </ServiceTemplate>
</template>

<style scoped>
.tracking-template :deep(.service-main) { max-width: 548px; }
.tracking-intro { display: grid; align-content: start; gap: 16px; min-height: 170px; }
.tracking-intro p { margin: 0; }
.tracking-intro a { text-decoration: underline; }
.tracking-form { display: grid; justify-items: start; gap: 20px; }
.tracking-form > label { width: 100%; }
.tracking-form :deep(.service-select) { gap: 4px; }
.tracking-form :deep(.service-select span) { font-size: 16px; line-height: 24px; font-weight: 400; }
.tracking-form :deep(select) { font-size: 15px; }
.tracking-form .service-action { min-width: 120px; min-height: 45px; font-size: 16px; font-weight: var(--font-weight-bold); }
.tracking-result { margin-top: 16px; }
@media (min-width: 769px) {
  .tracking-template :deep(.service-shell) { gap: clamp(40px, 5.55vw, 80px); }
  .tracking-template :deep(.service-main) { width: calc(100% - 24px); padding-block: 80px 90px; }
}
@media (max-width: 768px) {
  .tracking-template :deep(.service-main) { width: calc(100% - 40px); margin-inline: auto; padding-top: 24px; }
  .tracking-intro { min-height: 248px; }
}
</style>
