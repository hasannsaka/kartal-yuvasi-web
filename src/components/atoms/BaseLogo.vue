<script setup lang="ts">
import { siteName, siteSubtitle } from '../../data/siteIdentity'

defineProps<{ onDark?: boolean }>()
</script>

<template>
  <RouterLink to="/" class="brand-logo" :class="{ 'brand-logo--on-dark': onDark }">
    <img src="/images/studio/mark.png" alt="" width="38" height="38">
    <span class="brand-wordmark">
      <strong class="brand-name">{{ siteName }}</strong>
      <span class="brand-subtitle">{{ siteSubtitle }}</span>
    </span>
  </RouterLink>
</template>

<style scoped>
.brand-logo { display: inline-flex; align-items: center; gap: 9px; width: 205px; min-height: 40px; font-weight: 700; letter-spacing: -.025em; white-space: nowrap; line-height: 1; }
.brand-logo img { width: 40px; height: 40px; flex: none; object-fit: contain; }
.brand-logo--on-dark { color: white; }
.brand-wordmark { display: grid; gap: 3px; }
.brand-name { font-size: 22px; text-transform: uppercase; }
.brand-subtitle { color: #5e6369; font-size: 11px; font-weight: 400; letter-spacing: 0; }
.brand-logo--on-dark .brand-subtitle { color: #aeb0b3; }
.brand-logo--on-dark img { filter: invert(1); }
@media (max-width: 768px) {
  .brand-logo { width: 112px; min-height: 22px; gap: 5px; }
  .brand-logo img { width: 22px; height: 22px; }
  .brand-wordmark { gap: 2px; }
  .brand-name { font-size: 12px; }
  .brand-subtitle { font-size: 9px; }
}
</style>
