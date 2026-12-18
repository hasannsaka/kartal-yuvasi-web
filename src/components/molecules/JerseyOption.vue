<script setup lang="ts">
import type { PropType } from 'vue'
defineProps({
  option: { type: Object as PropType<{ name: string; image: string }>, required: true },
  active: Boolean
})

defineEmits(['select'])
</script>

<template>
  <button
    type="button"
    class="jersey-option"
    :class="{ active: active }"
    :aria-pressed="active"
    @click="$emit('select', option)"
  >
    <img :src="option.image" :alt="option.name" />

    <span>{{ option.name }}</span>
  </button>
</template>

<style scoped>
.jersey-option {
  width: 105px;
  padding: 8px;
  border: 1px solid #cccccc;
  background: transparent;
  cursor: pointer;
}

.jersey-option.active {
  background: #cccccc;
  border-color: #777777;
}

.jersey-option img {
  width: 100%;
  height: 60px;
  object-fit: contain;
}

.jersey-option span {
  display: block;
  font-size: 12px;
  font-weight: bold;
  margin-top: 5px;
}
</style>
