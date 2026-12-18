<script setup lang="ts">
import type { PropType } from 'vue'
import type { CampaignTile } from '~/types/commerce'
defineProps({
  campaign: {
    type: Object as PropType<CampaignTile>,
    required: true
  }
})
</script>

<template>
  <RouterLink
    :to="campaign.to"
    class="campaign-card"
  >
    <img
      :src="campaign.image"
      :alt="campaign.title"
      loading="lazy"
      decoding="async"
    />
    <span class="campaign-card-label">{{ campaign.title }}</span>
  </RouterLink>
</template>

<style scoped>
.campaign-card {
  position: relative;
  display: block;
  width: 100%;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  overflow: hidden;
}

.campaign-card img {
  display: block;
  width: 100%;
  height: auto;
}
.campaign-card-label {
  position: absolute;
  bottom: 10px;
  left: 10px;
  right: 10px;
  width: max-content;
  max-width: calc(100% - 20px);
  padding: 5px 10px;
  background: white;
  color: var(--color-black);
  font-size: clamp(14px, 1.5vw, 22px);
  font-weight: 700;
}
</style>
