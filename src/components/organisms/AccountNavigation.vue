<script setup lang="ts">
import { useAuthStore } from '../../stores/auth'

const auth = useAuthStore()
const links = [
  ['Profilim', '/hesabim/profil'], ['Siparişlerim', '/hesabim/siparisler'],
  ['Adreslerim', '/hesabim/adresler'], ['Favorilerim', '/hesabim/favoriler'], ['Yorumlarım', '/hesabim/yorumlar'],
  ['İadelerim', '/hesabim/iadeler'], ['Kuponlarım', '/hesabim/kuponlar'], ['Mesajlarım', '/hesabim/mesajlar'],
  ['Hediye Kartı', '/hediye-karti'], ['Şifre değiştir', '/hesabim/sifre-degistir'],
]
async function leave() {
  await auth.logout()
  await navigateTo('/')
}
</script>

<template>
  <nav class="account-navigation" aria-label="Hesabım">
    <NuxtLink v-for="[label, path] in links" :key="path" :to="path">{{ label }}</NuxtLink>
    <button v-if="auth.uid" class="market-button market-button--secondary" type="button" @click="leave">Çıkış yap</button>
  </nav>
</template>

<style scoped>
.account-navigation { display: flex; flex-direction: column; align-self: start; border: 1px solid var(--color-border); }
.account-navigation a { display: flex; align-items: center; padding: 10px 12px; min-height: 44px; }
.account-navigation a[aria-current] { background: #eeeeee; font-weight: 700; }
@media (max-width: 768px) {
  .account-navigation { flex-direction: row; overflow: auto; white-space: nowrap; }
}
</style>
