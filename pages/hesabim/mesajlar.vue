<script setup lang="ts">
import EmptyState from '~/src/components/atoms/EmptyState.vue'

definePageMeta({ layout: 'account', middleware: 'auth' })
useSeoMeta({ title: 'Mesajlarım', robots: 'noindex' })
</script>

<template>
  <section class="market-panel">
    <h1>Mesajlarım</h1>
    <EmptyState message="Gelen kutunda mesaj yok." />
    <NuxtLink class="market-link" to="/iletisim">İletişim formunu incele</NuxtLink>
  </section>
</template>
