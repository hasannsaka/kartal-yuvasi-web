<script setup lang="ts">
import type { Campaign } from '~/types/commerce'
const { data, status, error, refresh } = await useCatalogApi<Campaign[]>('/campaigns')
useStoreSeo('Kampanyalar')
</script>

<template>
  <NuxtLayout>
    <section class="market-content">
      <h1>Kampanyalar</h1>
      <p v-if="status === 'pending'" role="status">Kampanyalar yükleniyor…</p>
      <p v-else-if="error" role="alert">Kampanyalar yüklenemedi. <button type="button" @click="refresh()">Tekrar dene</button></p>
      <p v-else-if="!data?.data.length">Aktif kampanya bulunamadı.</p>
      <article v-for="item in data?.data" :key="item.slug" class="market-panel">
        <h2>{{ item.title }}</h2><p>{{ item.description }}</p>
        <NuxtLink class="market-link" to="/indirim">Ürünleri incele</NuxtLink>
      </article>
    </section>
  </NuxtLayout>
</template>
