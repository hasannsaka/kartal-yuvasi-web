<script setup lang="ts">
const value = defineModel<boolean>({ default: false })
</script>

<template>
  <input v-model="value" type="checkbox">
</template>
