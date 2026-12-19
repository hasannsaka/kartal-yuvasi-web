<script setup lang="ts">
import type { ProductVariant } from '~/types/commerce'
import { productLocation } from '../../data/productRoutes'

defineProps<{ variants: ProductVariant[] }>()
</script>

<template>
  <nav v-if="variants.length > 1" class="variant-picker" aria-label="Renk seçenekleri">
    <div class="variant-options">
      <RouterLink v-for="variant in variants" :key="variant.id" :to="productLocation(variant)" :aria-label="variant.color">
        <img :src="variant.image" alt="" loading="lazy" decoding="async" />
      </RouterLink>
    </div>
  </nav>
</template>

<style scoped>
.variant-picker { margin-block: 16px 8px; }
.variant-options { display: flex; flex-wrap: wrap; gap: 7px; }
.variant-options a { width: 43px; height: 44px; border: 1px solid transparent; padding: 2px; }
.variant-options a[aria-current='page'] { border-color: #222; }
.variant-options a:hover { border-color: #aaa; }
.variant-options img { width: 100%; height: 100%; object-fit: contain; mix-blend-mode: multiply; }
</style>
