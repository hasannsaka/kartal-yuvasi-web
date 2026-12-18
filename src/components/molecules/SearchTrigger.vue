<script setup lang="ts">
import { ref } from 'vue'
import BaseIcon from '../atoms/BaseIcon.vue'

defineProps({ expanded: Boolean })
defineEmits(['click'])
const trigger = ref<HTMLButtonElement | null>(null)
defineExpose({ focus: () => trigger.value?.focus({ preventScroll: true }) })
</script>

<template>
  <button
    ref="trigger"
    type="button"
    class="search-trigger"
    aria-label="Ara"
    aria-haspopup="dialog"
    :aria-expanded="expanded"
    :aria-controls="expanded ? 'site-search' : undefined"
    @click="$emit('click')"
  >
    <span>Ara</span>
    <BaseIcon name="search" :size="26" />
  </button>
</template>

<style scoped>
.search-trigger {
  display: flex;
  align-items: center;
  gap: 14px;
  border: none;
  background: transparent;
  font-size: var(--text-nav);
  line-height: var(--line-nav);
  font-weight: 700;
  min-height: 42px;
}

.search-trigger:hover { opacity: .75; }
@media (max-width: 768px) { .search-trigger span { display: none; } }
</style>
