<script setup lang="ts">
import View from '~/src/pages/ProductDetailPage.vue'
definePageMeta({ name: 'product-detail', ...{ alias: '/urunler/:slug(.*)*' } })

</script>

<template>
  <View />
</template>
