<script setup lang="ts">
import MainTemplate from '~/src/components/templates/MainTemplate.vue'
import AccountNavigation from '~/src/components/organisms/AccountNavigation.vue'
</script>

<template>
  <MainTemplate>
    <div class="account-frame">
      <AccountNavigation />
      <main><slot /></main>
    </div>
  </MainTemplate>
</template>
