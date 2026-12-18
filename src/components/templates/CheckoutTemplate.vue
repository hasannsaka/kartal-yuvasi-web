<script setup lang="ts">
import CheckoutHeader from '../organisms/CheckoutHeader.vue'
import AppFooter from '../organisms/AppFooter.vue'
</script>

<template>
  <CheckoutHeader />
  <slot />
  <AppFooter checkout />
</template>
