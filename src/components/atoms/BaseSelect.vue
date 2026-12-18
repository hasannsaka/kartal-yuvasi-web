<script setup lang="ts">
const value = defineModel<string>({ default: '' })
</script>

<template>
  <select v-model="value"><slot /></select>
</template>
