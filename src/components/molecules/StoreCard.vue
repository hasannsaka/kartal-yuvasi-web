<script setup lang="ts">
import BaseIcon from '../atoms/BaseIcon.vue'

defineProps({ store: { type: Object, required: true }, selected: Boolean })
defineEmits(['select'])
</script>

<template>
  <article class="store-card" :class="{ selected }">
    <h3>{{ store.name }}</h3>
    <dl>
      <dt>Adres</dt><dd>{{ store.address }}</dd>
      <template v-if="store.hours"><dt>Çalışma saatleri</dt><dd>{{ store.hours }}</dd></template>
      <template v-if="store.phone"><dt>Telefon</dt><dd class="store-phone"><a :href="'tel:' + store.phone.replace(/[^+0-9]/g, '')">{{ store.phone }}</a></dd></template>
    </dl>
    <button v-if="store.region" type="button" :aria-pressed="selected" @click="$emit('select')"><BaseIcon name="pin" :size="17" /> Haritada göster</button>
  </article>
</template>

<style scoped>
.store-card { padding: 20px 6px; border-bottom: 1px solid var(--color-border); }
.store-card.selected { box-shadow: inset 3px 0 var(--color-action); padding-inline-start: 10px; background: var(--color-surface); }
h3 { margin: 0 0 8px; font-size: 15px; font-weight: 700; }
dl { display: grid; gap: 4px; margin: 0 0 8px; font-size: 15px; overflow-wrap: anywhere; }
dt { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
dd { margin: 0; }
.store-phone { margin-top: 4px; color: #555; }
dd a:hover, dd a:focus-visible { text-decoration: underline; }
button { display: inline-flex; align-items: center; gap: 4px; min-height: 36px; padding: 4px 8px; border: 1px solid var(--color-border); background: #fff; color: inherit; }
</style>
