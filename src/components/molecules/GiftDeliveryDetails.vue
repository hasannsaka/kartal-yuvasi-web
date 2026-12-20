<script setup lang="ts">
import type { GiftCardDelivery } from '../../../types/commerce'

defineProps<{ delivery: GiftCardDelivery }>()
</script>

<template>
  <dl class="gift-delivery-details">
    <div><dt>Gönderen</dt><dd>{{ delivery.sender }}</dd></div>
    <div><dt>Alıcı</dt><dd>{{ delivery.recipient }} · {{ delivery.email }}</dd></div>
    <div><dt>Örnek gönderim</dt><dd><time :datetime="delivery.date">{{ delivery.date.split('-').reverse().join('.') }}</time></dd></div>
    <div v-if="delivery.note"><dt>Mesaj</dt><dd>{{ delivery.note }}</dd></div>
  </dl>
</template>

<style scoped>
.gift-delivery-details { font-size: .9em; overflow-wrap: anywhere; }
.gift-delivery-details dt { font-weight: 600; }
.gift-delivery-details dd { margin: 0 0 4px; }
</style>
