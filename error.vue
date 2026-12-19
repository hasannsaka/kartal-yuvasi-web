<script setup lang="ts">
import type { NuxtError } from '#app'
const props = defineProps<{ error: NuxtError }>()
useStoreSeo(() => props.error.statusCode === 404 ? 'Sayfa bulunamadı' : 'Bir sorun oluştu')
</script>

<template>
  <main class="auth-frame">
    <p>Hata {{ error.statusCode }}</p>
    <h1>{{ error.statusCode === 404 ? 'Sayfa bulunamadı' : 'Bir sorun oluştu' }}</h1>
    <p>İşleme ana sayfadan devam edebilirsiniz.</p>
    <button class="market-button" type="button" @click="clearError({ redirect: '/' })">Ana sayfaya dön</button>
  </main>
</template>
