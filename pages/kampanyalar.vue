<script setup lang="ts">
import type { Campaign } from '~/types/commerce'
const { data, status, error, refresh } = await useCatalogApi<Campaign[]>('/campaigns')
useStoreSeo('Kampanyalar')
</script>

<template>
  <NuxtLayout>
    <section class="market-content">
      <h1>Kampanyalar</h1>
      <p v-if="status === 'idle' || status === 'pending'" role="status">Kampanyalar yükleniyor…</p>
      <p v-else-if="error" role="alert">Kampanyalar yüklenemedi. <button type="button" @click="refresh()">Tekrar dene</button></p>
      <p v-else-if="!data?.data.length">Aktif kampanya bulunamadı.</p>
      <template v-else>
        <article v-for="item in data.data" :key="item.slug" class="market-panel">
          <NuxtLink :to="item.to" class="campaign-link">
            <img :src="item.image" alt="" loading="lazy" />
            <h2>{{ item.title }}</h2>
          </NuxtLink>
          <p>{{ item.description }}</p>
        </article>
      </template>
    </section>
  </NuxtLayout>
</template>

<style scoped>
.campaign-link { display: block; }
.campaign-link img { display: block; width: 100%; aspect-ratio: 2.4; object-fit: cover; }
</style>
