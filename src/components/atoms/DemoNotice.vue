<script setup lang="ts">
withDefaults(defineProps<{ title?: string }>(), { title: 'Simüle işlem.' })
</script>

<template>
  <p class="demo-notice"><strong>{{ title }}</strong> <slot /></p>
</template>

<style scoped>
.demo-notice { margin: 0 0 18px; padding: 12px 14px; border-inline-start: 3px solid #444; background: #f0f0f0; color: #222; font-size: 14px; }
</style>
