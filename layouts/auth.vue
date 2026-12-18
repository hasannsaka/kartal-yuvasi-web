<script setup lang="ts">
import BaseLogo from '~/src/components/atoms/BaseLogo.vue'
</script>

<template>
  <main class="auth-frame">
    <NuxtLink to="/" aria-label="Ana sayfa"><BaseLogo /></NuxtLink>
    <slot />
  </main>
</template>
