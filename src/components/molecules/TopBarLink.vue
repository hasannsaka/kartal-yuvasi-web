<script setup lang="ts">
import BaseIcon from '../atoms/BaseIcon.vue'

defineProps({
  text: String,
  icon: String,
  iconRight: {
    type: Boolean,
    default: false
  }
})

defineEmits(['click'])
</script>

<template>
  <button class="top-bar-link" @click="$emit('click')">
    <BaseIcon
      v-if="icon && !iconRight"
      :name="icon"
      :size="23"
    />

    <span>{{ text }}</span>

    <BaseIcon
      v-if="icon && iconRight"
      :name="icon"
      :size="23"
    />
  </button>
</template>

<style scoped>
.top-bar-link {
  display: flex;
  align-items: center;
  gap: 10px;
  border: none;
  background: transparent;
  padding: 0;
  color: var(--color-black);
  font-size: var(--text-nav);
  line-height: var(--line-nav);
  font-weight: 700;
  white-space: nowrap;
}

.top-bar-link:hover {
  opacity: 0.7;
}
</style>
