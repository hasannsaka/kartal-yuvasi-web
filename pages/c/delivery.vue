<script setup lang="ts">
import View from '~/src/pages/CheckoutDemoPage.vue'
definePageMeta({ layout: 'checkout', name: 'checkout-delivery', ...{ alias: ['/c/delivery-payment', '/c/shipping-and-payment'], middleware: 'cart-not-empty' } })
useSeoMeta({ title: 'Adres ve kargo', robots: 'noindex' })
</script>

<template>
  <View />
</template>
