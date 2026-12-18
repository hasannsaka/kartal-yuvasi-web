<script setup lang="ts">
import AppHeader from '../organisms/AppHeader.vue'
import AppFooter from '../organisms/AppFooter.vue'
import SupportWidget from '../organisms/SupportWidget.vue'
defineProps({ compact: Boolean })
</script>

<template>
  <div class="main-template" :class="{ compact }">

    <slot name="header"><AppHeader /></slot>

    <main>
      <slot />
    </main>

    <slot name="footer"><AppFooter /></slot>
    <SupportWidget :key="$route.path" />
  </div>
</template>

<style scoped>
.main-template:not(.compact) > main {
  min-height: calc(100vh - var(--header-top-height) - var(--header-main-height));
}

@media (max-width: 1100px) {
  .main-template:not(.compact) > main {
    min-height: calc(100vh - var(--header-top-height) - 58px);
  }
}

@media (max-width: 768px) {
  .main-template:not(.compact) > main {
    min-height: calc(100vh - var(--header-mobile-height));
  }
}
</style>
