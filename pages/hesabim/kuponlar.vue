<script setup lang="ts">
import AccountCoupons from '~/src/components/organisms/AccountCoupons.vue'

definePageMeta({ layout: 'account', middleware: 'auth' })
useSeoMeta({ title: 'Kuponlarım', robots: 'noindex' })
</script>

<template>
  <AccountCoupons />
</template>
