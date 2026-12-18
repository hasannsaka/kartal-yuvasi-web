<script setup lang="ts">
defineProps({
  current: Number,
  total: Number
})

defineEmits(['prev', 'next'])
</script>

<template>
  <div class="slider-controls">

    <button
      type="button"
      aria-label="Önceki görsel"
      @click="$emit('prev')"
    >
      ←
    </button>

    <button
      type="button"
      aria-label="Sonraki görsel"
      @click="$emit('next')"
    >
      →
    </button>

    <span class="slider-counter">
      {{ current }} / {{ total }}
    </span>

  </div>
</template>

<style scoped>
.slider-controls {
  display: flex;
  align-items: center;
  gap: 8px;
}

button {
  width: 50px;
  height: 50px;
  background: white;
  color: black;
  border: none;
  font-size: 28px;
}

button:hover {
  background: #dddddd;
}

.slider-counter {
  color: white;
  font-size: 14px;
  font-weight: bold;
  padding: 0 8px;
  text-shadow: 0 1px 4px black;
}
</style>
