<script setup lang="ts">
import View from '~/src/pages/GiftCardPage.vue'
definePageMeta({ name: 'gift-card', ...{ alias: '/hediyekarti' } })
useStoreSeo('Hediye kartı')
</script>

<template>
  <View />
</template>
