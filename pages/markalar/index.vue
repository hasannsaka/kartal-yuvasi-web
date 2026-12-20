<script setup lang="ts">
import type { Brand } from '~/types/commerce'
const { data, status, error, refresh } = await useCatalogApi<Brand[]>('/brands')
useStoreSeo('Markalar')
</script>

<template>
  <NuxtLayout>
    <section class="market-content">
      <h1>Markalar</h1>
      <p v-if="status === 'idle' || status === 'pending'" role="status">Markalar yükleniyor…</p>
      <p v-else-if="error" role="alert">Markalar yüklenemedi. <button type="button" @click="refresh()">Tekrar dene</button></p>
      <p v-else-if="!data?.data.length">Marka bulunamadı.</p>
      <ul v-else class="market-list"><li v-for="brand in data.data" :key="brand.slug" class="market-panel">
        <NuxtLink class="market-link" :to="'/markalar/' + brand.slug">{{ brand.name }}</NuxtLink>
        <p>{{ brand.description }}</p>
      </li></ul>
    </section>
  </NuxtLayout>
</template>
