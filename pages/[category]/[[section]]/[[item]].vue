<script setup lang="ts">
import View from '~/src/pages/CategoryPage.vue'
import { catalogCategories, categorySections } from '~/src/data/categories'

definePageMeta({
  name: 'category',
  validate: route => {
    const category = catalogCategories.find(entry => entry.slug === route.params.category)
    if (!category) return false
    const section = categorySections(category, true).find(entry => entry.slug === route.params.section)
    return (!route.params.section || Boolean(section)) &&
      (!route.params.item || Boolean(section?.children?.some(entry => entry.slug === route.params.item)))
  },
})

</script>

<template>
  <View />
</template>
