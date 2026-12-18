<script setup lang="ts">
import Article from '~/src/pages/InformationPage.vue'
import { articleSlugs } from '~/src/data/serviceNavigation'
definePageMeta({ name: 'information', path: '/:article(' + articleSlugs.join('|') + ')' })
</script>

<template><Article /></template>
