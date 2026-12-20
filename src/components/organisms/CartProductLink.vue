<script setup lang="ts">
import type { PropType } from 'vue'
import type { CartItem } from '~/types/commerce'
import { computed, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import { loadCatalogLinks } from '../../data/catalogSource'
import { productLocation } from '../../data/productRoutes'
import BaseIcon from '../atoms/BaseIcon.vue'

const props = defineProps({
  item: { type: Object as PropType<CartItem>, required: true },
  image: Boolean
})

const emit = defineEmits(['select'])
const slug = ref('')
const fallbackImage = ref('')
const linkStatus = ref<'idle' | 'pending' | 'success' | 'error'>('idle')
const hasArchivedImage = (source?: string) => Boolean(source && /^\/images\/studio\/(piece-|print-)/.test(source))
watch(() => props.item, async (item, _, onCleanup) => {
  slug.value = item.slug ?? ''
  fallbackImage.value = ''
  linkStatus.value = 'idle'
  if (item.giftCard || (slug.value && item.image && !hasArchivedImage(item.image))) return
  linkStatus.value = 'pending'
  if (import.meta.server) return

  let active = true
  onCleanup(() => { active = false })
  const links = await loadCatalogLinks()
  if (!active) return
  linkStatus.value = links ? 'success' : 'error'
  if (!links) return
  const variant = item.gender + '-' + item.jerseyVariantId
  if (!slug.value && item.productId && Object.hasOwn(links.ids, item.productId)) slug.value = links.ids[item.productId]
  if (!slug.value && Object.hasOwn(links.jerseys, variant)) slug.value = links.jerseys[variant]
  if (Object.hasOwn(links.images, slug.value)) fallbackImage.value = links.images[slug.value]
}, { immediate: true })
const to = computed(() => {
  if (props.item.giftCard) return { name: 'gift-card' }
  return slug.value ? productLocation({ slug: slug.value }) : undefined
})
const source = computed(() => hasArchivedImage(props.item.image) ? fallbackImage.value : props.item.image || fallbackImage.value)
</script>

<template>
  <component
    :is="to ? RouterLink : 'span'"
    :to="to"
    :class="{ 'cart-product-name': !image }"
    :aria-label="image ? item.name : undefined"
    @click="to && emit('select')"
  >
    <template v-if="image">
      <img v-if="source" :src="source" alt="" loading="lazy" decoding="async" />
      <span v-else-if="item.giftCard" class="cart-product-placeholder" aria-hidden="true"><BaseIcon name="gift" /></span>
      <span v-else-if="linkStatus === 'pending'" class="cart-product-placeholder" role="status">Görsel bekleniyor</span>
      <span v-else-if="linkStatus === 'error'" class="cart-product-placeholder">Görsel yüklenemedi</span>
      <span v-else class="cart-product-placeholder">Görsel bulunamadı</span>
    </template>
    <template v-else>{{ item.name }}</template>
  </component>
</template>

<style scoped>
a.cart-product-name:hover {
  text-decoration: underline;
}

.cart-product-placeholder {
  display: grid;
  place-items: center;
  background: var(--color-gray-100);
  text-align: center;
  color: #555;
  font-size: 11px;
}
</style>
