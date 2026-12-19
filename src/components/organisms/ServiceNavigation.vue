<script setup lang="ts">
import { computed, ref } from 'vue'
import { demoNavigation, directoryNavigation } from '../../data/serviceNavigation'

const props = defineProps<{ directory?: keyof typeof directoryNavigation }>()
const menu = computed(() => props.directory ? directoryNavigation[props.directory] : undefined)
const menuOpen = ref(false)
</script>

<template>
  <nav class="service-menu" :class="{ directory: menu }" :aria-label="menu?.title ?? 'Mağaza hizmetleri'">
    <h2 v-if="menu">{{ menu.title }}</h2>
    <button v-if="menu" type="button" class="directory-toggle" :aria-expanded="menuOpen" @click="menuOpen = !menuOpen">{{ menu.title }}</button>
    <div class="service-links" :class="{ 'is-open': menuOpen }">
      <RouterLink v-for="{ label, to } in menu?.links ?? demoNavigation" :key="label" :to="to">{{ label }}</RouterLink>
    </div>
  </nav>
</template>

<style scoped>
.service-menu { display: flex; flex-direction: column; align-self: start; border: 1px solid var(--color-border); }
.service-links { display: flex; flex-direction: column; }
.service-menu a { display: flex; align-items: center; min-height: var(--control-height); padding: 8px 12px; border-bottom: 1px solid var(--color-border); }
.service-menu a:last-child { border-bottom: 0; }
.service-menu a:hover, .service-menu a[aria-current] { background: var(--color-surface); }
.service-menu a[aria-current] { font-weight: var(--font-weight-bold); box-shadow: inset 3px 0 var(--color-action); }
.directory-toggle { display: none; }
.service-menu.directory { background: #eee; border: 0; }
.service-menu.directory h2 { margin: 0 0 24px; font-size: 18px; }
.service-menu.directory h2, .service-menu.directory a, .directory-toggle { text-transform: uppercase; font-weight: var(--font-weight-bold); }
.service-menu.directory a { min-height: 48px; border: 0; padding-inline: 0; }
.service-menu.directory a[aria-current] { box-shadow: none; background: transparent; text-decoration: underline; text-underline-offset: 4px; }
@media (min-width: 769px) {
  .service-menu.directory { align-self: stretch; padding: 52px 24px; }
}
@media (max-width: 768px) {
  .service-menu { display: flex; flex-direction: row; width: 100%; overflow-x: auto; scrollbar-width: none; }
  .service-menu::-webkit-scrollbar { display: none; }
  .service-menu a { flex: none; border: 0; white-space: nowrap; }
  .service-menu a[aria-current] { box-shadow: inset 0 -3px var(--color-action); }
  .service-links { flex-direction: row; }
  .service-menu.directory { display: block; }
  .service-menu.directory h2 { display: none; }
  .directory-toggle { display: block; width: 100%; min-height: 44px; text-align: left; padding: 8px 12px; border: 0; background: transparent; }
  .directory-toggle::after { content: '+'; float: right; }
  .directory-toggle[aria-expanded="true"]::after { content: '−'; }
  .directory .service-links { display: none; }
  .directory .service-links.is-open { display: grid; }
  .service-menu.directory a { min-height: 40px; padding-inline: 12px; white-space: normal; }
}
</style>
