<script setup lang="ts">
import View from '~/src/pages/CheckoutDemoPage.vue'
definePageMeta({ layout: 'checkout', name: 'checkout-summary', middleware: 'cart-not-empty' })
useSeoMeta({ title: 'Sipariş onayı', robots: 'noindex' })
</script>

<template>
  <View />
</template>
