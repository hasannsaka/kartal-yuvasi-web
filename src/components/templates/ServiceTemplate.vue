<script setup lang="ts">
import type { PropType } from 'vue'
import { computed, ref, watch } from 'vue'
import MainTemplate from './MainTemplate.vue'
import { demoNavigation, directoryNavigation } from '../../data/serviceNavigation'

const props = defineProps({ title: { type: String, required: true }, directory: String as PropType<keyof typeof directoryNavigation> })
const menu = computed(() => props.directory ? directoryNavigation[props.directory] : undefined)
const menuOpen = ref(false)
watch(() => props.title, () => { menuOpen.value = false })
</script>

<template>
  <MainTemplate compact>
    <div class="service-shell" :class="{ 'service-directory': menu }">
      <nav class="service-menu" :aria-label="menu?.title ?? 'Mağaza hizmetleri'">
        <h2 v-if="menu">{{ menu.title }}</h2>
        <button v-if="menu" type="button" class="directory-toggle" :aria-expanded="menuOpen" @click="menuOpen = !menuOpen">{{ menu.title }}</button>
        <div class="service-links" :class="{ 'is-open': menuOpen }">
          <RouterLink v-for="{ label, to } in menu?.links ?? demoNavigation" :key="label" :to="to">{{ label }}</RouterLink>
        </div>
      </nav>
      <section class="service-main">
        <h1>{{ title }}</h1>
        <slot />
      </section>
    </div>
  </MainTemplate>
</template>

<style scoped>
.service-shell { display: grid; grid-template-columns: minmax(170px, 19%) minmax(0, 1fr); max-width: 1360px; gap: clamp(16px, 3vw, 40px); padding: 30px var(--storefront-gutter) 52px; margin: 0 auto; }
.service-menu { display: flex; flex-direction: column; align-self: start; border: 1px solid var(--color-border); }
.service-links { display: flex; flex-direction: column; }
.service-menu a { display: flex; align-items: center; min-height: var(--control-height); padding: 8px 12px; border-bottom: 1px solid var(--color-border); }
.service-menu a:last-child { border-bottom: 0; }
.service-menu a:hover, .service-menu a[aria-current] { background: var(--color-surface); }
.service-menu a[aria-current] { font-weight: var(--font-weight-bold); box-shadow: inset 3px 0 var(--color-action); }
h1 { margin: 0 0 var(--space-3); font-size: clamp(24px, 2.25vw, 32px); font-weight: var(--font-weight-semibold); }
.service-main { min-width: 0; }
.service-main :deep(.service-panel) { min-width: 0; padding: clamp(14px, 2vw, 24px); border: 1px solid var(--color-border); overflow-wrap: anywhere; }
.service-main :deep(.service-action) { display: inline-flex; align-items: center; justify-content: center; min-height: var(--control-height); border: 1px solid var(--color-action); background: var(--color-action); color: #fff; padding: 8px 14px; font: inherit; font-weight: var(--font-weight-semibold); }
.service-main :deep(.service-action:disabled) { opacity: .5; cursor: default; }
.service-main :deep(.service-secondary) { color: var(--color-black); background: var(--color-white); }
.service-main :deep(h2) { margin: 0 0 12px; font-size: 20px; }
.directory-toggle { display: none; }
.service-directory .service-menu { background: #eee; border: 0; }
.service-directory .service-menu h2 { margin: 0 0 24px; font-size: 18px; }
.service-directory .service-menu h2, .service-directory .service-menu a, .directory-toggle { text-transform: uppercase; font-weight: var(--font-weight-bold); }
.service-directory .service-menu a { min-height: 48px; border: 0; padding-inline: 0; }
.service-directory .service-menu a[aria-current] { box-shadow: none; background: transparent; text-decoration: underline; text-underline-offset: 4px; }
.service-directory .service-main > h1 { font-size: 18px; padding-bottom: 16px; border-bottom: 1px solid var(--control-border); }
@media (min-width: 769px) {
  .service-directory { max-width: none; min-height: min(900px, 87vh); grid-template-columns: clamp(220px, 21.5vw, 310px) minmax(0, 1fr); gap: 40px; padding: 0; }
  .service-directory .service-menu { align-self: stretch; padding: 52px 24px; }
  .service-directory .service-main { max-width: 840px; width: calc(100% - 24px); padding: 40px 0 60px; }
}
@media (max-width: 768px) {
  .service-shell { grid-template-columns: minmax(0, 1fr); gap: 16px; padding-block-start: 16px; }
  .service-menu { display: flex; flex-direction: row; width: 100%; overflow-x: auto; scrollbar-width: none; }
  .service-menu::-webkit-scrollbar { display: none; }
  .service-menu a { flex: none; border: 0; white-space: nowrap; }
  .service-menu a[aria-current] { box-shadow: inset 0 -3px var(--color-action); }
  .service-links { flex-direction: row; }
  .service-directory .service-menu { display: block; }
  .service-directory .service-menu h2 { display: none; }
  .directory-toggle { display: block; width: 100%; min-height: 44px; text-align: left; padding: 8px 12px; border: 0; background: transparent; }
  .directory-toggle::after { content: '+'; float: right; }
  .directory-toggle[aria-expanded="true"]::after { content: '−'; }
  .service-directory .service-links { display: none; }
  .service-directory .service-links.is-open { display: grid; }
  .service-directory .service-menu a { min-height: 40px; padding-inline: 12px; white-space: normal; }
}
</style>
