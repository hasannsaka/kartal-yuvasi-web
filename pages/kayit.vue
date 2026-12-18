<script setup lang="ts">
import AuthForm from '~/src/components/organisms/AuthForm.vue'
definePageMeta({ layout: 'auth', middleware: 'guest' })
useStoreSeo('Üyelik')
</script>

<template><AuthForm mode="register" /></template>
