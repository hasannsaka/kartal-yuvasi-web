<script setup lang="ts">
import type { Category } from '~/types/commerce'
import { defineAsyncComponent, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import TopBar from './TopBar.vue'
import BaseIcon from '../atoms/BaseIcon.vue'
import BaseLogo from '../atoms/BaseLogo.vue'
import NavItem from '../molecules/NavItem.vue'
import SearchTrigger from '../molecules/SearchTrigger.vue'
import MegaMenu from './MegaMenu.vue'
import TopBarLink from '../molecules/TopBarLink.vue'
import { useCartStore } from '../../stores/cart'

import { categories, categoryLocation } from '../../data/categories'
import { readSearchQuery, searchLocation } from '../../data/searchRoutes'

const SearchPanel = defineAsyncComponent(() => import('./SearchPanel.vue'))
const CartPanel = defineAsyncComponent(() => import('./CartPanel.vue'))
const AccountPanel = defineAsyncComponent(() => import('./AccountPanel.vue'))
const isSearchOpen = ref(false)
const isAccountOpen = ref(false)
const isNavigationOpen = ref(false)
const activeCategory = ref<Category | null>(null)
const menuToggle = ref<HTMLButtonElement | null>(null)
const searchTrigger = ref<InstanceType<typeof SearchTrigger> | null>(null)
const navigation = ref<HTMLElement | null>(null)
const route = useRoute()
const router = useRouter()
const cart = useCartStore()
const isCartOpen = ref(false)
const compactHeader = import.meta.client ? window.matchMedia('(max-width: 1100px)') : undefined

function hasSubmenu(category: Category) {
  return Boolean(category.groups || category.tiles)
}

function openMenu(category: Category) {
  activeCategory.value = hasSubmenu(category) ? category : null
}

function closeNavigation() {
  activeCategory.value = null
  isNavigationOpen.value = false
}

function openDesktopMenu(category: Category) {
  if (!compactHeader?.matches) openMenu(category)
}

function closeDesktopMenu() {
  if (!compactHeader?.matches) closeNavigation()
}

function toggleNavigation() {
  if (isNavigationOpen.value) closeNavigation()
  else isNavigationOpen.value = true
}

function dismissNavigation() {
  if (isNavigationOpen.value) menuToggle.value?.focus()
  else if (navigation.value?.querySelector('#category-submenu')?.contains(document.activeElement)) {
    navigation.value?.querySelector<HTMLElement>('.category-entry:has(.submenu-toggle[aria-expanded="true"]) .nav-item')?.focus()
  }
  closeNavigation()
}

function openSearch() {
  closeNavigation()
  isSearchOpen.value = true
}

function openCart() {
  closeNavigation()
  isCartOpen.value = true
}

function openAccount() {
  closeNavigation()
  isAccountOpen.value = true
}

async function closeAccount() {
  isAccountOpen.value = false
  await nextTick()
  if (window.matchMedia('(max-width: 768px)').matches) menuToggle.value?.focus()
  else navigation.value?.closest('.app-header')?.querySelector<HTMLElement>('.account-trigger')?.focus()
}

async function closeSearch() {
  isSearchOpen.value = false
  await nextTick()
  searchTrigger.value?.focus()
}

function handleSearch(text: string) {
  closeSearch()
  router.push(searchLocation(text))
}

function toggleSubmenu(category: Category) {
  if (activeCategory.value?.slug === category.slug) activeCategory.value = null
  else openMenu(category)
}

async function focusSubmenu(event: KeyboardEvent, category: Category) {
  if (!hasSubmenu(category)) return

  event.preventDefault()
  openMenu(category)
  await nextTick()
  navigation.value?.querySelector<HTMLElement>('#category-submenu a')?.focus()
}

watch(() => route.fullPath, () => {
  closeNavigation()
  isCartOpen.value = false
  isAccountOpen.value = false
  if (isSearchOpen.value) closeSearch()
})
onMounted(() => compactHeader?.addEventListener('change', closeNavigation))
onUnmounted(() => compactHeader?.removeEventListener('change', closeNavigation))
</script>

<template>
  <header
    class="app-header"
    @mouseleave="closeDesktopMenu"
    @keydown.esc="dismissNavigation"
  >

    <!-- Arka plan karartma -->
    <div
      v-if="activeCategory || isNavigationOpen"
      class="menu-overlay"
      @mouseenter="closeDesktopMenu"
      @click="dismissNavigation"
    ></div>

    <div class="header-content">

      <div class="desktop-top" @mouseenter="closeDesktopMenu">
        <TopBar :quantity="cart.totalQuantity" :account-open="isAccountOpen" @open-cart="openCart" @open-account="openAccount" />
      </div>

      <div class="main-header">

        <button
          ref="menuToggle"
          class="menu-toggle"
          type="button"
          aria-label="Menü"
          aria-controls="main-navigation"
          :aria-expanded="isNavigationOpen"
          @click="toggleNavigation"
        >
          <BaseIcon :name="isNavigationOpen ? 'close' : 'menu'" :size="22" />
          <span>Menü</span>
        </button>

        <div
          class="logo-section"
          @mouseenter="closeDesktopMenu"
        >
          <BaseLogo />
        </div>

        <nav
          id="main-navigation"
          ref="navigation"
          class="main-nav"
          :class="{ 'is-open': isNavigationOpen }"
          aria-label="Ürün kategorileri"
        >
          <button class="mobile-account-link" type="button" aria-haspopup="dialog" @click="openAccount">
            <BaseIcon name="user" :size="18" />
            Hesabım
          </button>
          <div class="category-links">
            <div
              v-for="category in categories"
              :key="category.slug"
              class="category-entry"
              @mouseenter="openDesktopMenu(category)"
            >
              <NavItem
                :text="category.text"
                :to="categoryLocation(category.slug)"
                :brand-mark="category.brandMark"
                :sale="category.sale"
                :active="activeCategory ? activeCategory.slug === category.slug : route.params.category === category.slug || route.name === category.routeName"
                @focus="openDesktopMenu(category)"
                @keydown.down="focusSubmenu($event, category)"
                @select="closeNavigation"
              />
              <button
                v-if="hasSubmenu(category)"
                type="button"
                class="submenu-toggle"
                :aria-label="category.text + ' alt kategorileri'"
                :aria-expanded="activeCategory?.slug === category.slug"
                :aria-controls="activeCategory?.slug === category.slug ? 'category-submenu' : undefined"
                @click="toggleSubmenu(category)"
                @keydown.down="focusSubmenu($event, category)"
              >
                <BaseIcon name="chevron-down" :size="18" />
              </button>
            </div>
          </div>

          <MegaMenu
            v-if="activeCategory"
            :category="activeCategory"
            @select="closeNavigation"
          />

          <div class="mobile-links">
            <RouterLink :to="{ name: 'order-tracking' }">Sipariş Takip</RouterLink>
            <RouterLink :to="{ name: 'stores' }">Satış Noktaları</RouterLink>
            <RouterLink :to="{ name: 'help' }">Destek</RouterLink>
            <RouterLink :to="categoryLocation('hediye-karti')">Hediye Kartı</RouterLink>
          </div>
        </nav>

        <div
          class="search-section"
          @mouseenter="closeDesktopMenu"
        >
          <TopBarLink class="mobile-cart" :text="String(cart.totalQuantity)" icon="bag" icon-right :aria-label="'Sepetim, ' + cart.totalQuantity + ' ürün'" @click="openCart" />
          <SearchTrigger ref="searchTrigger" :expanded="isSearchOpen" @click="openSearch" />
        </div>

      </div>

    </div>

    <!-- Arama penceresi -->
    <SearchPanel
      v-if="isSearchOpen"
      :initial-query="route.name === 'search' ? readSearchQuery(route.query.q) : ''"
      @close="closeSearch"
      @search="handleSearch"
    />
    <CartPanel v-if="isCartOpen" @close="isCartOpen = false" />
    <AccountPanel v-if="isAccountOpen" @close="closeAccount" />

  </header>
</template>

<style scoped>
.app-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: var(--color-white);
}

.header-content {
  position: relative;
  z-index: 1;
  background: var(--color-white);
}

.main-header {
  display: grid;
  grid-template-columns: 19% 62% 19%;
  min-height: var(--header-main-height);
}

.logo-section {
  display: flex;
  align-items: center;
  padding-left: 3.5vw;
}

.main-nav {
  display: flex;
}

.category-links {
  position: relative;
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  gap: clamp(12px, 2vw, 32px);
  padding: 0 24px;
  isolation: isolate;
}

.category-links::before {
  content: '';
  position: absolute;
  inset: 0 -12px;
  background: var(--color-gray-100);
  clip-path: polygon(
    0 0,
    100% 0,
    98% 100%,
    2% 100%
  );
  z-index: -1;
}

.category-entry {
  display: flex;
  align-self: stretch;
}

@media (hover: hover) and (min-width: 1101px) {
  .category-links:has(.category-entry:hover) .category-entry:not(:hover) :deep(.nav-item.active)::after {
    content: none;
  }
}

.search-section {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding-right: 30px;
}

.menu-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  z-index: 0;
}

.menu-toggle,
.submenu-toggle,
.search-section :deep(.mobile-cart),
.mobile-account-link,
.mobile-links {
  display: none;
}

@media (max-width: 1100px) {
  .main-header {
    grid-template-columns: auto minmax(0, 1fr) auto;
    align-items: center;
    gap: 8px;
    min-height: 58px;
    padding: 0 clamp(8px, 3vw, 24px);
  }

  .logo-section {
    grid-column: 2;
    grid-row: 1;
    justify-content: center;
    padding: 0;
  }

  .menu-toggle {
    grid-column: 1;
    grid-row: 1;
    display: flex;
    align-items: center;
    gap: 4px;
    min-height: 44px;
    border: 0;
    padding: 0 4px;
    background: transparent;
    color: var(--color-black);
    font-size: 14px;
    font-weight: 700;
  }

  .search-section {
    grid-column: 3;
    grid-row: 1;
    padding: 0;
  }

  .search-section :deep(button) {
    min-height: 44px;
    gap: 4px;
    padding: 0 4px;
  }

  .main-nav {
    display: none;
    position: absolute;
    inset: 100% 0 auto;
    max-height: calc(100dvh - 145px);
    overflow-y: auto;
    overscroll-behavior: contain;
    background: var(--color-gray-100);
    border-top: 1px solid #ddd;
  }

  .main-nav.is-open {
    display: block;
  }

  .category-links {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(135px, 1fr));
    gap: 8px;
    padding: 12px;
    background: var(--color-white);
  }

  .category-links::before {
    display: none;
  }

  .category-links :deep(.nav-item) {
    flex: 1;
    min-height: 44px;
    padding: 0 4px 0 8px;
    gap: 6px;
  }

  .category-links :deep(.football-mark) {
    width: 26px;
  }

  .submenu-toggle {
    display: grid;
    place-items: center;
    width: 44px;
    min-height: 44px;
    padding: 0;
    border: 0;
    background: transparent;
    color: var(--color-black);
  }

  .submenu-toggle[aria-expanded='true'] svg {
    transform: rotate(180deg);
  }
}

@media (max-width: 768px) {
  .desktop-top { display: none; }
  .main-header { min-height: var(--header-mobile-height); gap: 12px; }
  .menu-toggle span, .search-section :deep(.search-trigger span) { display: none; }
  .logo-section { justify-content: flex-start; }
  .logo-section :deep(img) { max-width: 112px; }
  .search-section { gap: 8px; }
  .search-section :deep(.mobile-cart) { display: flex; }
  .menu-overlay { background: rgb(0 0 0 / 34%); }
  .main-nav { right: auto; width: min(300px, calc(100% - 48px)); max-height: calc(100dvh - var(--header-mobile-height)); }
  .mobile-account-link { display: flex; align-items: center; gap: 10px; width: 100%; min-height: 44px; padding: 0 16px; border: 0; background: var(--color-gray-100); color: inherit; font-weight: 700; }
  .category-links { grid-template-columns: 1fr; gap: 0; padding: 0 10px; }
  .category-entry { border-bottom: 1px solid var(--color-border); }
  .category-entry :deep(.nav-item), .submenu-toggle { min-height: 50px; }
  .submenu-toggle svg { width: 14px; transform: rotate(-90deg); }
  .submenu-toggle[aria-expanded='true'] svg { transform: none; }
  .mobile-links { display: flex; flex-wrap: wrap; gap: 0 16px; padding: 6px 16px; background: white; border-top: 1px solid #ddd; }
  .mobile-links a { display: flex; align-items: center; min-height: 44px; font-size: 13px; }
}
</style>
