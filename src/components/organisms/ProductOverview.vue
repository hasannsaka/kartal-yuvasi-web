<script setup lang="ts">
import type { PropType } from 'vue'
import type { Product } from '~/types/commerce'
import { useFavoritesStore } from '../../stores/favorites'
const favorites = useFavoritesStore()
import { computed, ref } from 'vue'
import ProductPrice from '../atoms/ProductPrice.vue'
import ProductGallery from './ProductGallery.vue'
import ProductPurchase from './ProductPurchase.vue'
import JerseyPrintOptions from './JerseyPrintOptions.vue'
import JerseyDropdown from '../molecules/JerseyDropdown.vue'
import ProductVariantLinks from '../molecules/ProductVariantLinks.vue'
import ProductActions from '../molecules/ProductActions.vue'
import ProductCompanions from './ProductCompanions.vue'
import { useJerseyPrint } from '../../composables/useJerseyPrint'
import { getCompanionProducts, getProductVariants } from '../../data/productDetails'
import { jerseyLeagueOptions } from '../../data/jerseyVariants'
import { formatPrice } from '../../data/money'

const props = defineProps({
  product: { type: Object as PropType<Product>, required: true }
})

defineEmits(['size-guide'])

const {
  mode, player, customName, customNumber, printName, printNumber, hasPrint, validationMessage
} = useJerseyPrint()

const personalize = ref(false)
const league = ref('Süper Lig')
const variants = computed(() => getProductVariants(props.product))
const companions = computed(() => getCompanionProducts(props.product))

const print = computed(() => props.product.jerseyVariantId && personalize.value ? {
  active: hasPrint.value,
  league: league.value,
  name: printName.value,
  number: printNumber.value,
  validation: validationMessage.value
} : undefined)
</script>

<template>
  <div class="product-overview">
    <div class="product-heading">
      <p>{{ product.displayBrand || product.brand }}</p>
      <h1>{{ product.detailName || product.name }}</h1>
      <p class="product-code">{{ product.modelCode ? 'Model kodu' : 'Ürün kodu' }} {{ product.modelCode ?? product.code }}</p>
      <div class="heading-price">
        <ProductPrice :price="product.price" :old-price="product.oldPrice" :price-from="product.priceFrom" />
        <span v-if="product.isNew" class="new-product">Yeni</span>
      </div>
    </div>
    <ProductGallery class="overview-gallery" :product="product" :print="print" />
    <div class="overview-purchase">
      <ProductVariantLinks :variants="variants" />
      <ProductPurchase v-if="!product.catalogOnly" :product="product" :print="print" @size-guide="$emit('size-guide')">
        <template v-if="product.jerseyVariantId" #personalization="{ unitPrice, printFee }">
          <div class="product-personalization">
            <label class="personalization-toggle">
              <input v-model="personalize" type="checkbox" />
              Formanızı Özelleştirin
            </label>
            <div v-if="personalize" class="detail-print-controls">
              <JerseyDropdown v-model="league" label="Lig" :options="jerseyLeagueOptions" />
              <JerseyPrintOptions
                v-model:mode="mode"
                v-model:player="player"
                v-model:custom-name="customName"
                v-model:custom-number="customNumber"
                detail
              />
              <div class="jersey-print-total">
                <strong>{{ formatPrice(unitPrice) }}</strong>
                <span v-if="printFee">Baskı ücreti {{ formatPrice(printFee) }}</span>
              </div>
            </div>
          </div>
        </template>
      </ProductPurchase>
      <div v-else class="catalog-product-note">
        <button v-if="product.sizes?.length" type="button" @click="$emit('size-guide')">Beden tablosu</button>
        <template v-if="product.bundleKind === 'jersey-print'">
          <p>Bu bedel, forma tasarımındaki baskı seçeneğine aittir.</p>
          <RouterLink :to="{ name: 'home', hash: '#forma-tasarla' }">Forma tasarımını aç</RouterLink>
        </template>
        <template v-else-if="product.bundleKind === 'bag'">
          <p>Poşet tercihine sepet özetinden ulaşabilirsin.</p>
          <RouterLink :to="{ name: 'cart' }">Sepeti aç</RouterLink>
        </template>
        <a v-else :href="product.referenceUrl" target="_blank" rel="noopener">Resmî koleksiyonda görüntüle</a>
      </div>
      <ProductActions :saved="favorites.codes.includes(product.code)" @toggle-favorite="favorites.toggle(product.code)" />
      <ProductCompanions :products="companions" />
      <slot name="information" />
    </div>
  </div>
</template>

<style scoped>
.product-overview {
  display: grid;
  max-width: 1180px;
  margin-inline: auto;
  padding-inline-start: 14px;
  grid-template-columns: minmax(0, 2.05fr) minmax(292px, 1fr);
  grid-template-areas: 'gallery heading' 'gallery purchase';
  grid-template-rows: auto 1fr;
  align-items: start;
  gap: 8px clamp(20px, 3vw, 42px);
}

.product-heading {
  grid-area: heading;
  min-width: 0;
}

.product-heading p {
  margin: 0 0 12px;
  font-size: 14px;
}

.product-heading h1 {
  margin: 0 0 10px;
  font-size: var(--text-product-title);
  line-height: var(--line-product-title);
  overflow-wrap: anywhere;
}

.product-heading .product-code {
  margin-bottom: 10px;
  color: #666;
  font-size: 11px;
}

.heading-price { display: flex; gap: 12px; align-items: center; justify-content: space-between; }
.product-heading :deep(.prices) {
  font-size: 25px;
}

.product-heading :deep(.discount) {
  margin-block-start: 8px;
}

.overview-gallery {
  grid-area: gallery;
}

.overview-purchase {
  grid-area: purchase;
}

.catalog-product-note { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; }
.catalog-product-note button { padding: 0; border: 0; background: transparent; }
.catalog-product-note button, .catalog-product-note a { text-decoration: underline; }

.product-personalization {
  border-block: 1px solid #ddd;
}

.personalization-toggle {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 0;
  cursor: pointer;
  font-size: 16px;
  line-height: var(--line-control);
  font-weight: 700;
  color: var(--color-red);
}

.personalization-toggle input { width: 17px; height: 17px; margin: 0; accent-color: #222; }
.new-product { color: #222529; font-size: 14px; }

.detail-print-controls {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 12px;
  padding: clamp(12px, 1.5vw, 20px);
  border: 1px solid var(--color-border);
}
.jersey-print-total { display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px 12px; }
.jersey-print-total strong { font-size: 22px; }
.jersey-print-total span { font-size: 13px; }

@media (max-width: 768px) {
  .product-overview {
    padding-inline-start: 0;
    grid-template-columns: minmax(0, 1fr);
    grid-template-areas: 'heading' 'gallery' 'purchase';
    grid-template-rows: auto;
  }

  .product-heading p { margin-bottom: 6px; }
  .product-heading h1 { margin-bottom: 6px; }
  .product-heading .product-code { margin-bottom: 6px; }
  .overview-gallery { margin-inline: calc(-1 * var(--detail-gutter)); }
}
</style>
