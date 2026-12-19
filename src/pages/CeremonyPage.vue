<script setup lang="ts">
import { ref } from 'vue'
import BaseIcon from '../components/atoms/BaseIcon.vue'
import ServiceSelect from '../components/molecules/ServiceSelect.vue'
import CeremonyHeader from '../components/organisms/CeremonyHeader.vue'
import MainTemplate from '../components/templates/MainTemplate.vue'
import { ceremonyContents, demoCeremonySessions } from '../data/serviceScenarios'
import { informationLink } from '../data/serviceNavigation'
import { studentProjectNotice } from '../data/siteIdentity'
import '../assets/fonts/ceremony-fonts.css'

const session = ref('')
const preview = ref<typeof demoCeremonySessions[number]>()
const packageIcons = ['jersey', 'pitch', 'stadium', 'camera']

function previewSession() {
  preview.value = demoCeremonySessions.find(entry => entry.id === session.value)
}
</script>

<template>
  <MainTemplate compact>
    <template #header><CeremonyHeader /></template>
    <section class="ceremony-demo">
      <div class="ceremony-hero">
        <h1>Futbol Seremonisi</h1>
        <p>Genç taraftarlar için maç günü deneyimi</p>
      </div>
      <div class="ceremony-layout">
        <section class="ceremony-package">
          <h2>Seremoni paketine dahil olanlar</h2>
          <ul class="ceremony-contents">
            <li v-for="(item, index) in ceremonyContents" :key="item">
              <BaseIcon :name="packageIcons[index]" :size="48" />
              <span>{{ item }}</span>
            </li>
          </ul>
        </section>
        <section class="ceremony-sessions">
          <h2>Bu Ayın Seremonileri</h2>
          <p>Şu anda satışa açık seremoni bulunmuyor.</p>
          <form class="ceremony-form" @submit.prevent="previewSession">
            <ServiceSelect v-model="session" label="Karşılaşma ve saat" :options="demoCeremonySessions" required @update:model-value="preview = undefined" />
            <button type="submit" class="service-action" :disabled="!session">Katılımı önizle</button>
            <p v-if="preview" role="status"><strong>{{ preview.name }}</strong> seçildi. Paket içeriği ile örnek katılım önizlemesi hazır.</p>
          </form>
        </section>
      </div>
    </section>
    <template #footer>
      <footer class="ceremony-footer">
        <nav class="ceremony-links" aria-label="Seremoni ile ilgili sayfalar">
          <RouterLink :to="informationLink('hakkimizda')">Hakkımızda</RouterLink>
          <RouterLink :to="informationLink('iletisim')">İletişim</RouterLink>
          <RouterLink :to="informationLink('guvenlik')">Veri kullanımı</RouterLink>
          <RouterLink :to="informationLink('mesafeli-satis-sozlesmesi')">Mesafeli Satış Sözleşmesi</RouterLink>
          <RouterLink :to="{ name: 'cart' }">Sepet</RouterLink>
        </nav>
        <p class="student-project-notice">{{ studentProjectNotice }}</p>
      </footer>
    </template>
  </MainTemplate>
</template>

<style scoped>
.ceremony-demo, .ceremony-footer { font-family: 'DM Sans', Arial, sans-serif; }
.ceremony-hero {
  display: grid; place-content: center; width: 100%; aspect-ratio: 1536 / 551; min-height: 135px; padding: 20px 24px;
  background: linear-gradient(90deg, #4a1117eb, #0b0a10bf 38%, #0a0b10ad 65%, #621920e8),
    url('/images/campaigns/ceremony.webp') center 60% / cover;
  color: white; text-align: center;
}
.ceremony-hero h1 { margin: 0; font-family: 'Inter Tight', Arial, sans-serif; font-size: clamp(30px, 5.9vw, 86px); line-height: 1; font-weight: 600; }
.ceremony-hero p { margin: 16px 0 0; font-size: clamp(15px, 2.2vw, 30px); }
.ceremony-layout { color: #121212; }
.ceremony-package {
  padding: clamp(47px, 5.55vw, 80px) 16px clamp(58px, 10vw, 144px);
  background: #f6f6f5;
  text-align: center;
}
.ceremony-package h2, .ceremony-sessions h2 {
  margin: 0 0 52px; font-family: 'Inter Tight', Arial, sans-serif; font-size: clamp(20px, 2vw, 24px); font-weight: 600;
  line-height: 1.2; text-decoration: underline; text-underline-offset: 5px;
}
.ceremony-contents { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 28px; width: min(100%, 1210px); margin: 0 auto; padding: 0; list-style: none; }
.ceremony-contents li { display: grid; justify-items: center; gap: 12px; font-size: 16px; font-weight: 600; line-height: 1.3; }
.ceremony-contents svg { color: #121212; stroke-width: 2.1; }
.ceremony-sessions { padding: clamp(42px, 4vw, 56px) 16px clamp(47px, 5.55vw, 80px); text-align: center; }
.ceremony-sessions h2 { margin-bottom: 20px; }
.ceremony-sessions > p { max-width: 560px; margin-inline: auto; color: #606369; line-height: 28px; }
.ceremony-form { display: grid; gap: 12px; max-width: 548px; margin-inline: auto; text-align: start; }
.ceremony-form button { justify-self: start; min-height: 44px; padding: 8px 18px; border: 1px solid #171717; background: #171717; color: white; }
.ceremony-form button:disabled { opacity: .5; }
.ceremony-footer { background: #090909; padding: 30px 20px; }
.ceremony-links { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px 24px; }
.ceremony-links a { color: white; font-size: 13px; font-weight: 600; line-height: 18.2px; text-transform: uppercase; }
.ceremony-links a:is(:hover, :focus-visible) { text-decoration: underline; }
.student-project-notice { max-width: 68ch; margin: 16px auto 0; color: #c5c5c5; font-size: 13px; line-height: 1.5; text-align: center; }
@media (max-width: 600px) {
  .ceremony-package h2 { margin-bottom: 32px; }
  .ceremony-contents { grid-template-columns: 1fr; gap: 30px; }
  .ceremony-links { flex-direction: column; align-items: center; gap: 0; }
  .ceremony-links a { display: grid; place-items: center; min-height: 36px; text-align: center; }
}
</style>
