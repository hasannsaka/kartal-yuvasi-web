<script setup lang="ts">
import AddressBook from '~/src/components/organisms/AddressBook.vue'
definePageMeta({ layout: 'account', middleware: 'auth' })
useSeoMeta({ title: 'Adreslerim', robots: 'noindex' })
</script>

<template><AddressBook /></template>
