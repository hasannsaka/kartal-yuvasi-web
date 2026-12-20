<script setup lang="ts">
import EmptyState from '~/src/components/atoms/EmptyState.vue'

definePageMeta({ layout: 'account', middleware: 'auth' })
useSeoMeta({ title: 'Kuponlarım', robots: 'noindex' })
</script>

<template>
  <section class="market-panel">
    <h1>Kuponlarım</h1>
    <EmptyState message="Kullanılabilir hesap kuponu yok." />
    <NuxtLink class="market-link" to="/kampanyalar">Mağaza kampanyalarını incele</NuxtLink>
  </section>
</template>
