<script setup lang="ts">
import { ref, watch } from 'vue'
import { useAuthStore } from '~/src/stores/auth'
import { useUiStore } from '~/src/stores/ui'
definePageMeta({ layout: 'account', middleware: 'auth' })
useSeoMeta({ title: 'Profilim', robots: 'noindex' })
const auth = useAuthStore()
const ui = useUiStore()
const name = ref('')
const { error, busy, submit } = useFormValidation()
function retrySession() { reloadNuxtApp() }
watch(() => auth.profile, user => { name.value = user?.name ?? '' }, { immediate: true })
async function save() {
  if (name.value.trim().length < 2) { error.value = 'Adınız en az 2 karakter olmalı.'; return }
  if (await submit(() => auth.saveProfile(name.value.trim()), 'Profil kaydedilemedi.')) ui.announce('Profil güncellendi.')
}
</script>

<template>

    <section>
      <h1>Profilim</h1>
      <p v-if="!auth.ready" role="status">Profil yükleniyor…</p>
      <p v-else-if="auth.sessionLoadError" role="alert">Profil bilgileri alınamadı. <button type="button" @click="retrySession">Tekrar dene</button></p>
      <p v-else-if="!auth.profile">Profil bulunamadı.</p>
      <form v-else class="market-form market-panel" @submit.prevent="save">
        <label>Ad soyad<input v-model.trim="name" autocomplete="name" maxlength="80" required></label>
        <p>{{ auth.profile?.email }}</p>
        <p v-if="error" role="alert">{{ error }}</p>
        <button class="market-button" :disabled="busy">Profili kaydet</button>
      </form>
    </section>

</template>
