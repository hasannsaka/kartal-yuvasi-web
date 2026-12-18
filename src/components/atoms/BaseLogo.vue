<script setup lang="ts">
defineProps<{ onDark?: boolean }>()
</script>

<template>
  <RouterLink to="/" class="brand-logo" :class="{ 'brand-logo--on-dark': onDark }">
    <img src="/images/studio/mark.png" alt="" width="38" height="38">
    <span>Kartal <b>Atölye</b></span>
  </RouterLink>
</template>

<style scoped>
.brand-logo { display: inline-flex; align-items: center; gap: 9px; width: 205px; min-height: 40px; font-weight: 700; letter-spacing: -.025em; white-space: nowrap; font-size: 27px; line-height: 1; }
.brand-logo img { width: 40px; height: 40px; flex: none; object-fit: contain; }
.brand-logo--on-dark { color: white; }
.brand-logo b { font-weight: 600; }
.brand-logo--on-dark img { filter: invert(1); }
@media (max-width: 768px) {
  .brand-logo { width: 112px; min-height: 22px; gap: 5px; font-size: 14px; }
  .brand-logo img { width: 22px; height: 22px; }
}
</style>
