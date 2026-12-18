<script setup lang="ts">
import { computed } from 'vue'
import DemoNotice from '../components/atoms/DemoNotice.vue'
import FavoriteProducts from '../components/organisms/FavoriteProducts.vue'
import MainTemplate from '../components/templates/MainTemplate.vue'
import { accountLink, informationLink } from '../data/serviceNavigation'
import { useDemoStore } from '../stores/demo'

const demo = useDemoStore()
const route = useRoute()
const tabs = [
  { id: 'giris', label: 'Giriş Yap' },
  { id: 'uyelik', label: 'Üye Ol' },
  { id: 'favoriler', label: 'Favorilerim' },
  { id: 'siparisler', label: 'Siparişlerim' },
  { id: 'kuponlar', label: 'Kuponlarım' },
  { id: 'profil', label: 'Örnek Profil' }
]
const tab = computed(() => tabs.find(item => item.id === route.query.sekme) ?? tabs[0])
const accessTab = computed(() => ['giris', 'uyelik'].includes(tab.value.id))
</script>

<template>
  <MainTemplate compact>
    <section class="account-demo" :class="{ 'account-access': accessTab }">
      <h1>Hesabım</h1>
      <DemoNotice>Giriş ve üyelik örnek düğmelerle canlandırılır. Parola veya kişisel bilgi istenmez.</DemoNotice>
      <nav aria-label="Hesap bölümleri">
        <RouterLink
          v-for="item in tabs"
          :key="item.id"
          :to="accountLink(item.id)"
          :aria-current="item.id === tab.id ? 'page' : undefined"
        >{{ item.label }}</RouterLink>
      </nav>
      <section class="account-content" :aria-label="tab.label">
        <h2>{{ tab.label }}</h2>
        <FavoriteProducts v-if="tab.id === 'favoriler'" />
        <template v-else-if="tab.id === 'siparisler'">
          <p>Hazır örnekler üzerinden sipariş aşamalarını keşfedebilirsin.</p>
          <RouterLink :to="{ name: 'order-tracking' }">Sipariş Takip</RouterLink>
          <RouterLink :to="informationLink('cayma-formu')">İade örneği</RouterLink>
        </template>
        <template v-else-if="tab.id === 'kuponlar'">
          <p>Demo katalogda kayıtlı kupon yok. Ürüne uygulanan kampanyaları sepet özetinde görebilirsin.</p>
          <RouterLink :to="{ name: 'cart' }">Sepet özeti</RouterLink>
        </template>
        <template v-else-if="tab.id === 'profil'">
          <p>Bu oturumdaki örnek hesap görünümü {{ demo.accountPreview ? 'açık' : 'kapalı' }}.</p>
          <RouterLink :to="accountLink('giris')">Giriş demosu</RouterLink>
          <RouterLink :to="informationLink('guvenlik')">Güvenlik ve veri kullanımı</RouterLink>
        </template>
        <template v-else>
          <dl class="demo-profile">
            <div><dt>Örnek hesap</dt><dd>Demo taraftar profili</dd></div>
            <div><dt>İşlem</dt><dd>{{ tab.id === 'uyelik' ? 'Üyelik önizlemesi' : 'Giriş önizlemesi' }}</dd></div>
          </dl>
          <p v-if="demo.accountPreview" role="status">Örnek hesap görünümü açık.</p>
          <p v-else>{{ tab.id === 'uyelik' ? 'Örnek üyelik adımını dene.' : 'Örnek hesap görünümünü aç.' }}</p>
          <button type="button" @click="demo.accountPreview = !demo.accountPreview">
            {{ demo.accountPreview ? 'Örnek görünümü kapat' : tab.id === 'uyelik' ? 'Üyelik demosunu başlat' : 'Örnek giriş yap' }}
          </button>
          <p v-if="tab.id === 'uyelik'"><RouterLink :to="informationLink('uyelik-sozlesmesi')">Üyelik sözleşmesi hakkında</RouterLink></p>
          <p v-else><RouterLink :to="informationLink('sifremi-unuttum')">Örnek erişim yardımı</RouterLink></p>
        </template>
      </section>
    </section>
  </MainTemplate>
</template>

<style scoped>
.account-demo { max-width: 920px; margin: 0 auto; padding: 28px 16px 56px; }
.account-demo h1 { margin: 0 0 14px; }
.account-demo nav { display: flex; flex-wrap: wrap; gap: 6px; border-bottom: 1px solid #ddd; }
.account-demo nav a { display: inline-flex; align-items: center; min-height: 44px; padding: 6px 12px; }
.account-demo nav a[aria-current] { border-bottom: 2px solid #222; font-weight: 700; }
.account-content { margin-top: 14px; padding: var(--space-3); border: 1px solid var(--color-border); }
.account-content h2 { margin: 0 0 8px; font-size: 20px; }
.account-content > a { text-decoration: underline; }
.account-content > a + a { margin-inline-start: 12px; }
.account-content > button { min-height: var(--control-height); padding: 8px 12px; border: 0; background: var(--color-action); color: white; }
.account-access {
  max-width: none;
  padding: clamp(24px, 4.86vw, 70px) clamp(16px, 3.33vw, 48px) 56px;
  background: #161616;
  color: white;
}
.account-access > .demo-notice, .account-access > nav { max-width: 400px; }
.account-access nav a { border-bottom: 2px solid transparent; }
.account-access nav a[aria-current] { border-color: white; }
.account-access .account-content {
  width: min(100%, 400px);
  padding: clamp(16px, 2.78vw, 40px);
  background: var(--color-surface);
  color: var(--color-black);
}
.account-access .account-content > button { width: 100%; }
.demo-profile { display: grid; gap: 16px; margin: 16px 0; }
.demo-profile dd {
  display: grid;
  align-items: center;
  min-height: var(--control-height);
  margin: 4px 0 0;
  padding-inline: 12px;
  border: 1px solid var(--control-border);
  background: var(--color-white);
}
</style>
