<script setup lang="ts">
import AuthForm from '~/src/components/organisms/AuthForm.vue'
definePageMeta({ layout: 'auth', middleware: 'guest' })
useStoreSeo('Şifre sıfırlama')
</script>

<template><AuthForm mode="reset" /></template>
