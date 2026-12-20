<script setup lang="ts">
import AuthForm from './AuthForm.vue'
import { useAuthStore } from '../../stores/auth'
import { ref } from 'vue'
import OverlayPanel from '../molecules/OverlayPanel.vue'
import { accountLink, informationLink } from '../../data/serviceNavigation'
import { useDemoStore } from '../../stores/demo'

const emit = defineEmits(['close'])
const demo = useDemoStore()
const auth = useAuthStore()
const registration = ref(false)
const status = ref('')

function selectTab(register: boolean) {
  registration.value = register
  status.value = ''
}

function preview() {
  demo.accountPreview = true
  status.value = registration.value ? 'Örnek üyelik görünümü hazır.' : 'Örnek hesap görünümü açık.'
}
</script>

<template>
  <OverlayPanel id="account-panel" label="Hesabım" class="account-dialog" @close="emit('close')">
    <div class="account-panel-tabs" aria-label="Hesap işlemleri">
      <button type="button" :aria-pressed="!registration" @click="selectTab(false)">Giriş Yap</button>
      <button type="button" :aria-pressed="registration" @click="selectTab(true)">Üye Ol</button>
    </div>
    <template v-if="auth.available">
      <nav v-if="auth.uid" class="account-panel-links" aria-label="Hesap bölümleri">
        <RouterLink to="/hesabim/profil" @click="emit('close')">Profilim</RouterLink>
        <RouterLink to="/hesabim/siparisler" @click="emit('close')">Siparişlerim</RouterLink>
        <RouterLink to="/hesabim/adresler" @click="emit('close')">Adreslerim</RouterLink>
        <RouterLink to="/hesabim/iadeler" @click="emit('close')">İadelerim</RouterLink>
        <RouterLink to="/hesabim/kuponlar" @click="emit('close')">Kuponlarım</RouterLink>
        <RouterLink to="/hesabim/mesajlar" @click="emit('close')">Mesajlarım</RouterLink>
      </nav>
      <AuthForm v-else :mode="registration ? 'register' : 'login'" embedded />
    </template>
    <template v-else>
    <dl class="account-panel-fields">
      <div v-if="registration"><dt>Ad</dt><dd>Örnek</dd></div>
      <div v-if="registration"><dt>Soyad</dt><dd>Taraftar</dd></div>
      <div><dt>E-posta</dt><dd>taraftar@example.invalid</dd></div>
      <div><dt>Şifre</dt><dd aria-label="Önizleme şifresi">••••••••</dd></div>
      <div v-if="registration"><dt>Şifre tekrar</dt><dd aria-label="Önizleme şifresi">••••••••</dd></div>
      <div v-if="registration"><dt>Cinsiyet</dt><dd>Belirtilmedi</dd></div>
      <div v-if="registration"><dt>Cep telefonu</dt><dd>Örnek profil</dd></div>
    </dl>
    <div v-if="!registration" class="account-panel-help">
      <label><input v-model="demo.rememberDemoAccount" type="checkbox" /> Beni hatırla</label>
      <RouterLink :to="informationLink('sifremi-unuttum')" @click="emit('close')">Şifremi Unuttum</RouterLink>
    </div>
    <RouterLink v-else class="account-policy" :to="informationLink('uyelik-sozlesmesi')" @click="emit('close')">Üyelik sözleşmesi</RouterLink>
    <button type="button" class="account-apply" @click="preview">{{ registration ? 'Üye Ol' : 'Giriş Yap' }}</button>
    <p v-if="status" role="status">{{ status }}</p>
    <div v-if="!registration" class="account-panel-social">
      <p>veya</p>
      <button type="button" disabled>Facebook ile bağlan</button>
      <button type="button" disabled>Google ile devam edin</button>
    </div>
    <nav class="account-panel-links" aria-label="Hesap bölümleri">
      <RouterLink :to="accountLink('favoriler')" @click="emit('close')">Favorilerim</RouterLink>
      <RouterLink :to="accountLink('siparisler')" @click="emit('close')">Siparişlerim</RouterLink>
      <RouterLink :to="accountLink('kuponlar')" @click="emit('close')">Kuponlarım</RouterLink>
    </nav>
    </template>
  </OverlayPanel>
</template>

<style scoped>
.account-dialog { --panel-width: 410px; --panel-padding: 30px 40px 22px; }
.account-panel-tabs { display: flex; justify-content: center; margin: 0 24px 18px; }
.account-panel-tabs button { min-height: 40px; padding: 6px 20px; border: 1px solid transparent; background: transparent; font-size: 14px; font-weight: 700; text-transform: uppercase; }
.account-panel-tabs button[aria-pressed="true"] { border-color: var(--control-border); }
.account-panel-note { margin: 0 0 10px; color: #555; font-size: 13px; }
.account-panel-fields { display: grid; gap: 16px; margin: 0; }
.account-panel-fields dt { margin-bottom: 5px; font-size: 16px; }
.account-panel-fields dd { display: flex; align-items: center; min-height: 44px; margin: 0; padding: 6px 14px; border: 1px solid var(--control-border); border-radius: 2px; color: #4b4b4b; }
.account-panel-help { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; margin: 14px 0; }
.account-panel-help label { display: inline-flex; align-items: center; gap: 6px; }
.account-panel-help input { margin: 0; accent-color: var(--color-action); }
.account-policy { display: block; margin-block: 12px; text-decoration: underline; }
.account-apply { width: 100%; min-height: 45px; border: 0; background: var(--color-action); color: white; font-size: 16px; font-weight: 700; }
.account-panel-social { display: grid; justify-items: center; gap: 8px; }
.account-panel-social p { margin: 16px 0 10px; }
.account-panel-social button { min-height: 40px; padding: 4px 14px; border: 1px solid #ccc; background: white; color: #555; }
.account-panel-social button:first-of-type { width: min(100%, 248px); min-height: 44px; text-transform: uppercase; font-weight: 700; }
.account-panel-social button:last-of-type { width: 100%; }
.account-panel-links { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px 14px; margin-top: 15px; font-size: 13px; text-decoration: underline; }
@media (max-width: 600px) {
  .account-dialog { --panel-mobile-padding: 24px; }
  .account-dialog :deep(.store-dialog-panel) { width: 100%; max-height: calc(100dvh - var(--header-mobile-height)); margin-top: var(--header-mobile-height); background: #f1f1f1; }
  .account-panel-fields dd { background: white; }
}
</style>
