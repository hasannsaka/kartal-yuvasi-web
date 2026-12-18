<script setup lang="ts">
defineProps<{ message: string }>()
</script>

<template>
  <p role="status" aria-live="polite" aria-busy="true">{{ message }}</p>
</template>
