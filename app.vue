<script setup lang="ts">
import QuickPreview from '~/src/components/organisms/QuickPreview.vue'
import { siteName, siteTitle } from '~/src/data/siteIdentity'
import { useUiStore } from '~/src/stores/ui'

const route = useRoute()
const ui = useUiStore()
useSeoMeta({
  description: 'Özgün örnek ürünlerle tasarlanmış spor giyim mağazası.',
  ogTitle: siteTitle,
  ogSiteName: siteName,
  ogDescription: 'Spor giyim, forma ve aksesuar koleksiyonu.',
  ogType: 'website',
})
</script>

<template>
  <NuxtLoadingIndicator color="#d4001a" />
  <NuxtLayout :name="route.meta.layout ?? false"><NuxtPage /></NuxtLayout>
  <QuickPreview />
  <p v-if="ui.toast" class="market-toast" role="status">{{ ui.toast }}</p>
</template>
