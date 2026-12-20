<script setup lang="ts">
import ChangePasswordForm from '~/src/components/organisms/ChangePasswordForm.vue'

definePageMeta({ layout: 'account', middleware: 'auth' })
useSeoMeta({ title: 'Şifre değiştir', robots: 'noindex' })
</script>

<template>
  <section>
    <h1>Şifre değiştir</h1>
    <ChangePasswordForm />
  </section>
</template>
