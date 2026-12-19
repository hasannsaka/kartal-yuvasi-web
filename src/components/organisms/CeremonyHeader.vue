<script setup lang="ts">
import { defineAsyncComponent, ref } from 'vue'
import BaseIcon from '../atoms/BaseIcon.vue'
import BaseLogo from '../atoms/BaseLogo.vue'
import { informationLink } from '../../data/serviceNavigation'
import { useCartStore } from '../../stores/cart'

const CartPanel = defineAsyncComponent(() => import('./CartPanel.vue'))
const cart = useCartStore()
const showCart = ref(false)
const menuOpen = ref(false)
const menuButton = ref<HTMLButtonElement | null>(null)

function dismissMenu() {
  if (!menuOpen.value) return
  menuOpen.value = false
  menuButton.value?.focus()
}
</script>

<template>
  <header class="ceremony-header" :class="{ 'has-open-menu': menuOpen }" @keydown.esc="dismissMenu">
    <BaseLogo on-dark />
    <nav id="ceremony-menu" :class="{ 'is-open': menuOpen }" aria-label="Seremoni gezinmesi">
      <RouterLink :to="{ name: 'ceremony' }" aria-current="page" @click="dismissMenu">Ana Sayfa</RouterLink>
      <RouterLink :to="informationLink('iletisim')" @click="dismissMenu">İletişim</RouterLink>
    </nav>
    <button class="ceremony-cart" type="button" :aria-label="'Sepetim, ' + cart.totalQuantity + ' ürün'" :aria-expanded="showCart" @click="menuOpen = false; showCart = true">
      <BaseIcon name="bag" :size="22" />
      <span>{{ cart.totalQuantity }}</span>
    </button>
    <button ref="menuButton" class="ceremony-menu-toggle" type="button" aria-label="Seremoni menüsü" aria-controls="ceremony-menu" :aria-expanded="menuOpen" @click="menuOpen = !menuOpen">
      <BaseIcon :name="menuOpen ? 'close' : 'menu'" :size="24" />
    </button>
    <CartPanel v-if="showCart" @close="showCart = false" />
  </header>
</template>

<style scoped>
.ceremony-header { position: relative; z-index: 1; display: flex; align-items: center; gap: clamp(28px, 7.6vw, 110px); min-height: 89px; padding: 8px clamp(12px, 4.15vw, 60px); background: #090909; color: white; font-family: 'DM Sans', Arial, sans-serif; }
.ceremony-header :deep(.brand-logo) { width: clamp(108px, 15vw, 214px); min-width: max-content; }
nav { display: flex; flex-wrap: wrap; gap: 4px clamp(12px, 2vw, 26px); font-size: 14px; font-weight: 600; line-height: 16.8px; text-transform: uppercase; }
nav a { color: inherit; }
nav a[aria-current], nav a:hover { text-decoration: underline; text-underline-offset: 6px; }
button { position: relative; flex: none; display: grid; place-items: center; width: 44px; height: 44px; border: 0; background: transparent; color: inherit; }
.ceremony-cart { margin-inline-start: auto; }
.ceremony-menu-toggle { display: none; }
button span { position: absolute; top: 3px; right: 2px; min-width: 16px; padding: 0 3px; border-radius: 12px; background: #b32332; font-size: 11px; }
@media (max-width: 600px) {
  .ceremony-header { min-height: 70px; gap: 12px; padding-inline: 8px 20px; }
  .ceremony-header :deep(.brand-logo) { width: clamp(124px, 52vw, 200px); }
  nav { display: none; position: absolute; inset: 100% 0 auto; min-height: calc(100dvh - 70px); padding-top: clamp(22px, 14vh, 118px); background: #090909; }
  nav.is-open { display: grid; align-content: start; justify-items: center; gap: 12px; }
  nav a { padding: 0 20px; font-family: 'Inter Tight', Arial, sans-serif; font-size: clamp(22px, 7.2vw, 28px); line-height: 40px; }
  .has-open-menu .ceremony-cart { visibility: hidden; }
  .ceremony-menu-toggle { display: grid; }
}
</style>
