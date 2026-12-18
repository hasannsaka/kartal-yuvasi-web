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
  </RouterLink>
</template>

<style scoped>
.campaign-card {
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
</style>
