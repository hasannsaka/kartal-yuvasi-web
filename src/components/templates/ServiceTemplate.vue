<script setup lang="ts">
import MainTemplate from './MainTemplate.vue'
import ServiceNavigation from '../organisms/ServiceNavigation.vue'
import type { directoryNavigation } from '../../data/serviceNavigation'

defineProps<{ title: string; directory?: keyof typeof directoryNavigation }>()
</script>

<template>
  <MainTemplate compact>
    <div class="service-shell" :class="{ 'service-directory': directory }">
      <ServiceNavigation :key="title" :directory="directory" />
      <section class="service-main">
        <h1>{{ title }}</h1>
        <slot />
      </section>
    </div>
  </MainTemplate>
</template>

<style scoped>
.service-shell { display: grid; grid-template-columns: minmax(170px, 19%) minmax(0, 1fr); max-width: 1360px; gap: clamp(16px, 3vw, 40px); padding: 30px var(--storefront-gutter) 52px; margin: 0 auto; }
h1 { margin: 0 0 var(--space-3); font-size: clamp(24px, 2.25vw, 32px); font-weight: var(--font-weight-semibold); }
.service-main { min-width: 0; }
.service-main :deep(.service-panel) { min-width: 0; padding: clamp(14px, 2vw, 24px); border: 1px solid var(--color-border); overflow-wrap: anywhere; }
.service-main :deep(.service-action) { display: inline-flex; align-items: center; justify-content: center; min-height: var(--control-height); border: 1px solid var(--color-action); background: var(--color-action); color: #fff; padding: 8px 14px; font: inherit; font-weight: var(--font-weight-semibold); }
.service-main :deep(.service-action:disabled) { opacity: .5; cursor: default; }
.service-main :deep(.service-secondary) { color: var(--color-black); background: var(--color-white); }
.service-main :deep(h2) { margin: 0 0 12px; font-size: 20px; }
.service-directory .service-main > h1 { font-size: 18px; padding-bottom: 16px; border-bottom: 1px solid var(--control-border); }
@media (min-width: 769px) {
  .service-directory { max-width: none; min-height: min(900px, 87vh); grid-template-columns: clamp(220px, 21.5vw, 310px) minmax(0, 1fr); gap: 40px; padding: 0; }
  .service-directory .service-main { max-width: 840px; width: calc(100% - 24px); padding: 40px 0 60px; }
}
@media (max-width: 768px) {
  .service-shell { grid-template-columns: minmax(0, 1fr); gap: 16px; padding-block-start: 16px; }
}
</style>
