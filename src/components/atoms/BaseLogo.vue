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
.brand-logo { display: inline-flex; align-items: center; gap: 10px; font-weight: 700; letter-spacing: -.035em; white-space: nowrap; font-size: clamp(17px, 2vw, 26px); }
.brand-logo img { width: 38px; height: 38px; border-radius: 8px; object-fit: contain; }
.brand-logo--on-dark { color: white; }
.brand-logo b { font-weight: 400; }
</style>
