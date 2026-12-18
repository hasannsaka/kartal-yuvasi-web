<script setup lang="ts">
defineProps<{ value: number }>()
</script>

<template>
  <span :aria-label="'5 üzerinden ' + value + ' puan'">{{ value }}/5</span>
</template>
