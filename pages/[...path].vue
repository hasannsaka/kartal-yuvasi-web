<script setup lang="ts">
import { setResponseStatus } from 'h3'
import View from '~/src/pages/NotFoundPage.vue'
definePageMeta({ name: 'not-found' })
useStoreSeo('Sayfa bulunamadı')
if (import.meta.server) { const event = useRequestEvent(); if (event) setResponseStatus(event, 404) }
</script>

<template>
  <View />
</template>
