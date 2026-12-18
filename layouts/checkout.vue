<script setup lang="ts">
import CheckoutHeader from '~/src/components/organisms/CheckoutHeader.vue'
import AppFooter from '~/src/components/organisms/AppFooter.vue'
</script>

<template>
  <div>
    <CheckoutHeader />
    <main><slot /></main>
    <AppFooter checkout />
  </div>
</template>
