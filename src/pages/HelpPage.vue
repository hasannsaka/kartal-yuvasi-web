<script setup lang="ts">
import DemoNotice from '../components/atoms/DemoNotice.vue'
import ServiceTemplate from '../components/templates/ServiceTemplate.vue'
import { informationLink } from '../data/serviceNavigation'

const route = useRoute()
</script>

<template>
  <ServiceTemplate title="Destek">
    <section class="help-page">
      <DemoNotice>Bu sayfa eğitim projesinin yerel yardım alanıdır.</DemoNotice>
        <details>
          <summary>Sepet ve ödeme simülasyonu</summary>
          <p>Sepet özetinde ürünleri görebilir, hediye paketi seçebilir ve teslimat adımlarını deneyebilirsin.</p>
          <RouterLink :to="{ name: 'cart' }">Sepet özeti</RouterLink>
        </details>
        <details>
          <summary>Favoriler</summary>
          <p>Ürün detayında favorine eklediğin ürünler bu tarayıcıda kalır.</p>
          <RouterLink :to="{ name: 'account', query: { sekme: 'favoriler' } }">Favorilerim</RouterLink>
        </details>
        <details :open="route.query.konu === 'cerezler'">
          <summary>Çerez tercihleri</summary>
          <p>Yerel tarayıcı saklama alanı sepet ve favori tercihlerini hatırlamak için kullanılır.</p>
          <RouterLink :to="informationLink('cerez-tercihleri')">Örnek tercihleri aç</RouterLink>
        </details>
        <nav class="help-actions" aria-label="Yardım bağlantıları">
          <RouterLink class="service-action service-secondary" :to="{ name: 'stores' }">Satış noktaları</RouterLink>
          <RouterLink class="service-action service-secondary" :to="{ name: 'order-tracking' }">Sipariş Takip</RouterLink>
          <RouterLink class="service-action service-secondary" :to="informationLink('sikca-sorulan-sorular')">Sıkça Sorulan Sorular</RouterLink>
          <RouterLink class="service-action service-secondary" :to="informationLink('iletisim')">İletişim</RouterLink>
          <RouterLink class="service-action service-secondary" :to="informationLink('katalog')">Katalog</RouterLink>
          <RouterLink class="service-action service-secondary" :to="informationLink('kampanyalar')">Kampanyalar</RouterLink>
        </nav>
      <p>Resmî mağaza hattı · <a href="tel:+908503991903">0850 399 1903</a></p>
    </section>
  </ServiceTemplate>
</template>

<style scoped>
.help-page { max-width: 850px; }
.help-page details { padding: 12px 0; border-block-end: 1px solid #ddd; }
.help-page summary { cursor: pointer; font-weight: 700; }
.help-page details a, .help-page p a { text-decoration: underline; }
.help-actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 16px; }
</style>
