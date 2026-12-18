<script setup lang="ts">
import QuickPreview from '~/src/components/organisms/QuickPreview.vue'
import { useUiStore } from '~/src/stores/ui'

const route = useRoute()
const ui = useUiStore()
useSeoMeta({
  titleTemplate: title => title && title !== 'Kartal Atölye' ? title + ' · Kartal Atölye' : 'Kartal Atölye',
  description: 'Özgün örnek ürünlerle tasarlanmış spor giyim mağazası.',
  ogTitle: 'Kartal Atölye',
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
