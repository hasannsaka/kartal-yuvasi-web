<script setup lang="ts">
const value = defineModel<string>({ default: '' })
</script>

<template>
  <textarea v-model="value" />
</template>
