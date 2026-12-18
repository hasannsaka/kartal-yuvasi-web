<script setup lang="ts">
import type { PropType } from 'vue'
import type { Category, CategoryLink } from '~/types/commerce'
import MenuColumn from '../molecules/MenuColumn.vue'
import { categoryLocation, quickLinks } from '../../data/categories'

const props = defineProps({
  category: { type: Object as PropType<Category>, required: true }
})

defineEmits(['select'])

function sectionLink(section: CategoryLink) {
  return { text: section.text, to: categoryLocation(props.category.slug, section.slug) }
}

function groupLinks(group: CategoryLink) {
  return [sectionLink(group), ...(group.children ?? []).map(item => ({
    text: item.text,
    to: categoryLocation(props.category.slug, group.slug, item.slug)
  }))]
}
</script>

<template>
  <div
    id="category-submenu"
    class="mega-menu"
    :class="{ 'football-menu': category.tiles }"
  >

    <!-- FUTBOL kategorisi -->
    <div v-if="category.tiles" class="football-tiles">

      <RouterLink
        v-for="tile in category.tiles"
        :key="tile.slug"
        :to="sectionLink(tile).to"
        class="football-tile"
        @click="$emit('select')"
      >
        <img :src="tile.image" alt="" />
        <span>{{ tile.text }}</span>
      </RouterLink>

    </div>

    <!-- Diğer kategoriler -->
    <template v-else>

      <div class="menu-image">
        <img
          :src="category.image"
          alt=""
        />
      </div>

      <div class="menu-columns">

        <MenuColumn
          :items="quickLinks.map(sectionLink)"
          :quick="true"
          @select="$emit('select')"
        />

        <MenuColumn
          v-for="group in category.groups"
          :key="group.slug"
          :items="groupLinks(group)"
          @select="$emit('select')"
        />

      </div>

    </template>

  </div>
</template>

<style scoped>
.mega-menu {
  position: absolute;
  top: 100%;
  left: 0;
  width: 100%;
  min-height: 410px;
  background: var(--color-gray-100);
  display: flex;
  padding: 28px 3%;
  z-index: 2;
}

.menu-image {
  width: 30%;
  flex-shrink: 0;
}

.menu-image img {
  width: 280px;
  height: 350px;
  object-fit: contain;
}

.menu-columns {
  display: flex;
  flex: 1;
  align-items: flex-start;
  gap: clamp(16px, 3vw, 45px);
}

.menu-columns > * {
  min-width: 0;
  flex: 0 1 125px;
}

.football-menu {
  min-height: 262px;
  padding-block: 21px;
  justify-content: center;
  align-items: center;
}

.football-tiles {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 45px;
}

.football-tile {
  position: relative;
  border: none;
  background: transparent;
  width: 220px;
  padding: 0;
}

.football-tile img {
  width: 100%;
  height: 220px;
  display: block;
  object-fit: cover;
}

.football-tile span {
  position: absolute;
  inset: auto 0 0;
  padding: 16px 12px 9px;
  color: white;
  text-align: left;
  background: linear-gradient(transparent, rgb(0 0 0 / 85%));
  font-size: 13px;
  font-weight: 700;
}

.football-tile:hover {
  opacity: 0.8;
}
@media (max-width: 1250px) {
  .menu-image {
    width: 24%;
  }

  .menu-image img {
    max-width: 100%;
  }

  .menu-columns {
    gap: 16px;
  }
}

@media (max-width: 1100px) {
  .mega-menu {
    position: static;
    display: block;
    min-height: 0;
    padding: 16px 12px;
  }

  .menu-image {
    display: none;
  }

  .menu-columns,
  .football-tiles {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(125px, 1fr));
    gap: 20px 12px;
  }

  .football-tiles {
    grid-template-columns: repeat(2, minmax(0, 220px));
  }

  .football-tile {
    width: 100%;
  }

  .football-tile img {
    height: auto;
    aspect-ratio: 1;
  }
}
</style>
