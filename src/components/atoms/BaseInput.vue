<script setup lang="ts">
defineProps({
  modelValue: String,
  placeholder: String,
  type: {
    type: String,
    default: 'text'
  }
})

defineEmits(['update:modelValue'])
</script>

<template>
  <input
    :type="type"
    :value="modelValue"
    :placeholder="placeholder"
    @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
  />
</template>

<style scoped>
input {
  width: 100%;
  height: 44px;
  padding: 0 18px;
  border: 1px solid #cccccc;
  background: white;
  font-size: 16px;
  outline: none;
}

input:focus {
  border-color: #111111;
}
</style>