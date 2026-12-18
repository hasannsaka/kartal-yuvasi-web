<script setup lang="ts">
import { orderStages } from '../../data/serviceScenarios'
defineProps({ stage: { type: Number, required: true } })
</script>

<template>
  <ol class="order-timeline">
    <li v-for="(label, index) in orderStages" :key="label" :aria-current="index === stage ? 'step' : undefined" :class="{ completed: index <= stage }">
      <span class="timeline-dot" aria-hidden="true">{{ index < stage ? '✓' : '' }}</span>
      {{ label }}
      <small v-if="index === stage">Güncel durum</small>
    </li>
  </ol>
</template>

<style scoped>
.order-timeline { display: grid; gap: 0; padding: 0; margin: 12px 0 0; list-style: none; }
.order-timeline li { position: relative; display: flex; align-items: center; gap: 8px; min-height: 42px; color: #555; }
.timeline-dot { display: grid; place-items: center; width: 20px; height: 20px; border-radius: 50%; border: 1px solid #777; background: #fff; flex: none; }
.completed .timeline-dot { border-color: var(--color-action); background: var(--color-action); color: #fff; }
.order-timeline [aria-current] { color: var(--color-black); font-weight: var(--font-weight-semibold); }
small { margin-left: auto; }
</style>
