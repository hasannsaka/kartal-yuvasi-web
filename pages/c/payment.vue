<script setup lang="ts">
import View from '~/src/pages/CheckoutDemoPage.vue'
definePageMeta({ layout: 'checkout', name: 'checkout-payment', ...{ middleware: 'cart-not-empty' } })
useSeoMeta({ title: 'Ödeme', robots: 'noindex' })
</script>

<template>
  <View />
</template>
