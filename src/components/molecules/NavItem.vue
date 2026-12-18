<script setup lang="ts">
defineProps({
  text: String,
  to: { type: Object, required: true },
  active: Boolean,
  sale: Boolean,
  brandMark: Boolean
})

defineEmits(['select'])
</script>

<template>
  <RouterLink
    :to="to"
    class="nav-item"
    :class="{ active, sale }"
    @click="$emit('select')"
  >
    <img
      v-if="brandMark"
      src="/images/studio/mark.png"
      alt=""
      class="football-mark"
    />

    <span>{{ text }}</span>
  </RouterLink>
</template>

<style scoped>
.nav-item {
  display: flex;
  align-items: center;
  gap: 10px;
  position: relative;
  height: 100%;
  padding: 0;
  border: none;
  background: transparent;
  font-size: var(--text-nav);
  line-height: var(--line-nav);
  font-weight: 700;
  white-space: nowrap;
}

.football-mark {
  width: 32px;
  height: 16px;
  object-fit: contain;
}

.sale {
  color: var(--color-red);
}

.nav-item:hover::after,
.nav-item.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 4px;
  background: currentColor;
}
</style>
