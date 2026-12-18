<script setup lang="ts">
import type { PropType } from 'vue'
import type { CampaignTile } from '~/types/commerce'
import CampaignCard from '../molecules/CampaignCard.vue'

defineProps({
  campaigns: Array as PropType<CampaignTile[]>,
  collection: Boolean
})
</script>

<template>
  <section class="campaign-grid" :class="{ 'collection-grid': collection }">

    <CampaignCard
      v-for="campaign in campaigns"
      :key="campaign.id"
      :campaign="campaign"
    />

  </section>
</template>

<style scoped>
.campaign-grid {
  width: 100%;
  max-width: 1536px;
  margin: 0 auto;
  padding: 10px 16px 30px;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.collection-grid { padding: 0; margin-bottom: 20px; }
.campaign-grid:not(.collection-grid) :deep(img) { aspect-ratio: 900 / 604; }
.collection-grid :deep(img) { aspect-ratio: 745 / 500; object-fit: cover; }

@media (max-width: 768px) {
  .campaign-grid {
    grid-template-columns: 1fr;
  }
  .collection-grid { padding-inline: 20px; gap: 16px; }
}
</style>
