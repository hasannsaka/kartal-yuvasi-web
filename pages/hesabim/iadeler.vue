<script setup lang="ts">
import AccountReturns from '~/src/components/organisms/AccountReturns.vue'

definePageMeta({ layout: 'account', middleware: 'auth' })
useSeoMeta({ title: 'İadelerim', robots: 'noindex' })
</script>

<template>
  <AccountReturns />
</template>
