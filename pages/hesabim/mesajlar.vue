<script setup lang="ts">
import AccountMessages from '~/src/components/organisms/AccountMessages.vue'

definePageMeta({ layout: 'account', middleware: 'auth' })
useSeoMeta({ title: 'Mesajlarım', robots: 'noindex' })
</script>

<template>
  <AccountMessages />
</template>
