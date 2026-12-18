<script setup lang="ts">
import MainTemplate from '../components/templates/MainTemplate.vue'
</script>

<template>
  <MainTemplate compact>
    <section class="not-found">
      <h1>Sayfa bulunamadı</h1>
      <p>Adres değişmiş veya hatalı yazılmış olabilir.</p>
      <RouterLink :to="{ name: 'home' }">Ana sayfaya dön</RouterLink>
    </section>
  </MainTemplate>
</template>

<style scoped>
.not-found { padding: 48px 16px; text-align: center; background: var(--color-gray-100); }
.not-found h1 { margin: 0; }
.not-found a { text-decoration: underline; }
</style>
