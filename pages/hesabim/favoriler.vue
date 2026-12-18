<script setup lang="ts">
import FavoriteProducts from '~/src/components/organisms/FavoriteProducts.vue'
definePageMeta({ layout: 'account', middleware: 'auth' })
useSeoMeta({ title: 'Favorilerim', robots: 'noindex' })
</script>

<template><section><h1>Favorilerim</h1><FavoriteProducts /></section></template>
