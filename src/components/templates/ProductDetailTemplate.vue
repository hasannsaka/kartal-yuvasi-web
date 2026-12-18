<script setup lang="ts">
import type { PropType } from 'vue'
import type { Breadcrumb } from '~/types/commerce'
import MainTemplate from './MainTemplate.vue'

defineProps({
  breadcrumbs: { type: Array as PropType<Breadcrumb[]>, default: () => [] }
})
</script>

<template>
  <MainTemplate>
    <div class="product-detail-layout">
      <nav class="detail-breadcrumbs" aria-label="Sayfa yolu">
        <RouterLink to="/">Ana Sayfa</RouterLink>
        <template v-for="entry in breadcrumbs" :key="entry.label">
          <RouterLink v-if="entry.to" :to="entry.to">{{ entry.label }}</RouterLink>
          <span v-else aria-current="page">{{ entry.label }}</span>
        </template>
      </nav>
      <slot />
    </div>
  </MainTemplate>
</template>

<style scoped>
.product-detail-layout {
  --detail-gutter: clamp(12px, 3vw, 40px);
  max-width: 1440px;
  min-height: 55vh;
  margin: 0 auto;
  padding: 28px var(--detail-gutter) 26px;
}

.detail-breadcrumbs {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 8px;
  margin-bottom: clamp(18px, 3vw, 40px);
  color: #555;
  font-size: 13px;
  overflow-wrap: anywhere;
}

.detail-breadcrumbs a {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.detail-breadcrumbs > :not(:first-child)::before {
  content: '/';
  margin-inline-end: 8px;
}

@media (max-width: 768px) {
  .product-detail-layout { padding-top: 16px; }
  .detail-breadcrumbs { display: none; }
}
</style>
