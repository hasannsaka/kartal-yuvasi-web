<script setup lang="ts">
import AuthForm from '~/src/components/organisms/AuthForm.vue'
definePageMeta({ layout: 'auth', middleware: 'guest' })
useStoreSeo('Giriş')
</script>

<template><AuthForm mode="login" /></template>
