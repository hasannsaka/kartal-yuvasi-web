<script setup lang="ts">
import EmptyState from '~/src/components/atoms/EmptyState.vue'

definePageMeta({ layout: 'account', middleware: 'auth' })
useSeoMeta({ title: 'İadelerim', robots: 'noindex' })
</script>

<template>
  <section class="market-panel">
    <h1>İadelerim</h1>
    <EmptyState message="Kayıtlı iade talebi yok." />
    <NuxtLink class="market-link" to="/cayma-formu">İade sürecini örnek formda incele</NuxtLink>
  </section>
</template>
