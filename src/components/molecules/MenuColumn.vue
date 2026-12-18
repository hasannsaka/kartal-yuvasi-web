<script setup lang="ts">
import type { PropType } from 'vue'
import type { RouteLocationRaw } from 'vue-router'
defineProps({
  items: Array as PropType<{ text: string; to: RouteLocationRaw }[]>,
  quick: Boolean
})

defineEmits(['select'])
</script>

<template>
  <div class="menu-column">

    <RouterLink
      v-for="(item, index) in items"
      :key="item.text"
      :to="item.to"
      class="menu-link"
      :class="{
        bold: index === 0 || quick,
        sale: item.text === 'İndirimli'
      }"
      @click="$emit('select')"
    >
      {{ item.text }}
    </RouterLink>

  </div>
</template>

<style scoped>
.menu-column {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
}

.menu-link {
  border: none;
  background: transparent;
  padding: 0;
  text-align: left;
  font-size: 14px;
  line-height: 1.3;
  letter-spacing: 0.7px;
  color: var(--color-black);
  max-width: 100%;
  overflow-wrap: anywhere;
}

.bold {
  font-weight: 700;
  margin-bottom: 4px;
}

.sale {
  color: var(--color-red);
}

.menu-link:hover {
  text-decoration: underline;
}
</style>
