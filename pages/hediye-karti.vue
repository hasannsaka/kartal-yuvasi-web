<script setup lang="ts">
import GiftCardForm from '~/src/components/organisms/GiftCardForm.vue'
import MainTemplate from '~/src/components/templates/MainTemplate.vue'
definePageMeta({ name: 'gift-card', ...{ alias: '/hediyekarti' } })
useStoreSeo('Hediye kartı')
</script>

<template>
  <MainTemplate compact><GiftCardForm /></MainTemplate>
</template>
