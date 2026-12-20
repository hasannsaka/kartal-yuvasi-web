<script setup lang="ts">
import type { PropType } from 'vue'
import type { CartItem, PrintPreview, Product } from '~/types/commerce'
import { computed, ref, watch } from 'vue'
import JerseyConfirmation from '../molecules/JerseyConfirmation.vue'
import WarningToast from '../molecules/WarningToast.vue'
import { useCartStore } from '../../stores/cart'
import { getItemCampaignDiscount } from '../../data/cartPricing'
import { jerseyCampaign, jerseyPrintFee } from '../../data/jerseyPricing'
import { formatPrice, isValidPrice, toCents } from '../../data/money'

const props = defineProps({
  product: { type: Object as PropType<Product>, required: true },
  print: Object as PropType<PrintPreview>
})

defineEmits(['size-guide'])

const cart = useCartStore()
const size = ref(props.product.standardSize ?? '')
const quantity = ref(1)
const sizeGroup = ref<HTMLElement | null>(null)
const warning = ref('')
const added = ref(false)
const pendingItem = ref<CartItem | null>(null)

const requiresSize = computed(() => props.product.requiresSize !== false)
const sizes = computed(() => props.product.sizes ?? [])
const availableSizes = computed(() => props.product.availableSizes ?? sizes.value)
const purchaseBlocked = computed(() => !isValidPrice(props.product.price) ||
  props.product.inStock === false || (requiresSize.value && !availableSizes.value.length))
const printFee = computed(() => props.print?.active ? jerseyPrintFee : 0)
const unitPrice = computed(() => (toCents(props.product.price) + toCents(printFee.value)) / 100)
const campaignDiscount = computed(() => getItemCampaignDiscount({ ...props.product, quantity: 1 }))

watch(size, () => { warning.value = ''; added.value = false })
watch([quantity, () => props.print?.name, () => props.print?.number, () => props.print?.validation], () => {
  warning.value = ''
  added.value = false
})

function addItem(item: CartItem | null) {
  if (!item) return
  cart.addItem(item)
  pendingItem.value = null
  added.value = true
}

function requestAdd() {
  added.value = false
  if (purchaseBlocked.value) return

  if (requiresSize.value && !availableSizes.value.includes(size.value)) {
    warning.value = 'Lütfen ürün bedenini seçin'
    sizeGroup.value?.querySelector<HTMLInputElement>('input:enabled')?.focus({ preventScroll: true })
    return
  }

  if (props.print?.validation) {
    warning.value = props.print.validation
    return
  }

  if (!Number.isInteger(quantity.value) || quantity.value < 1 || quantity.value > 5) {
    warning.value = 'Lütfen geçerli bir adet seçin'
    return
  }

  warning.value = ''
  const product = props.product
  const item = {
    id: product.id,
    slug: product.slug,
    name: product.name,
    image: product.image,
    price: unitPrice.value,
    basePrice: product.price,
    printFee: printFee.value,
    quantity: quantity.value,
    size: size.value,
    gender: product.gender,
    jerseyVariantId: product.jerseyVariantId,
    printName: props.print?.name,
    printNumber: props.print?.number,
    league: props.print?.active ? props.print.league : undefined
  }

  if (props.print?.active) pendingItem.value = item
  else addItem(item)
}
</script>

<template>
  <section class="product-purchase" aria-label="Ürün ve sepet seçenekleri">
    <p v-if="campaignDiscount" class="basket-discount">
      Sepette %{{ jerseyCampaign.rate * 100 }} indirim
      <strong>{{ formatPrice(unitPrice - campaignDiscount) }}</strong>
    </p>

    <form class="detail-form" novalidate @submit.prevent="requestAdd">
      <fieldset v-if="sizes.length" ref="sizeGroup" class="size-group">
        <legend>Beden</legend>
        <div class="size-options">
          <label v-for="value in sizes" :key="value">
            <input v-model="size" type="radio" name="product-size" :value="value" :disabled="!availableSizes.includes(value)" />
            <span>{{ value }}</span>
          </label>
        </div>
      </fieldset>
      <button v-if="sizes.length" type="button" class="size-guide-button" @click="$emit('size-guide')">Beden tablosu</button>

      <p v-if="product.inStock === false" class="purchase-unavailable">
        Bu ürün katalog kontrolünde stokta görünmüyordu.
      </p>
      <p v-else-if="!isValidPrice(product.price)" class="purchase-unavailable">
        Geçerli ürün fiyatı bulunmuyor.
      </p>
      <p v-else-if="purchaseBlocked" class="purchase-unavailable">
        Bu ürün için doğrulanmış beden seçeneği henüz bulunmuyor.
      </p>

      <slot name="personalization" :unit-price="unitPrice" :print-fee="printFee" />

      <div class="detail-purchase-actions">
        <label v-if="product.quantitySelector">
          Adet
          <select v-model.number="quantity" :disabled="purchaseBlocked">
            <option v-for="count in 5" :key="count" :value="count">{{ count }}</option>
          </select>
        </label>
        <button type="submit" class="detail-add-button" :disabled="purchaseBlocked">Sepete Ekle</button>
      </div>
      <div v-if="added" class="purchase-success">
        <span role="status">Ürün sepetine eklendi.</span>
        <RouterLink :to="{ name: 'cart' }">Sepete Git</RouterLink>
      </div>
    </form>

    <WarningToast v-if="warning" :message="warning" @close="warning = ''" />
    <JerseyConfirmation
      v-if="pendingItem"
      :item="pendingItem"
      :preview-image="product.secondImage"
      @close="pendingItem = null"
      @confirm="addItem(pendingItem)"
    />
  </section>
</template>

<style scoped>
.product-purchase {
  min-width: 0;
}

.basket-discount {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  margin: 0;
  padding: 8px 10px;
  gap: 8px;
  background: var(--color-gray-100);
  font-size: 14px;
}

.purchase-unavailable {
  margin: 8px 0 0;
  font-size: 13px;
  line-height: 1.5;
}

.detail-form {
  display: grid;
  gap: 11px;
  margin-top: 12px;
}

.size-group {
  min-width: 0;
  margin: 0;
  border: 0;
  padding: 0;
}
.size-options label:has(input:disabled) { opacity: .45; cursor: default; }

.size-group legend {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}

.size-options {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  max-width: 220px;
}

.size-options label {
  position: relative;
  cursor: pointer;
}

.size-options input {
  position: absolute;
  opacity: 0;
  margin: 0;
}

.size-options span {
  display: grid;
  place-items: center;
  min-width: 44px;
  min-height: 38px;
  padding: 4px 8px;
  border: 1px solid #ccc;
  font-size: 13px;
}

.size-options input:checked + span {
  border-color: var(--color-black);
  background: var(--color-black);
  color: var(--color-white);
}

.size-options input:focus-visible + span {
  outline: 2px solid #444444;
  outline-offset: 2px;
}

.size-guide-button {
  margin: 0 0 3px;
  justify-self: start;
  padding: 0;
  border: 0;
  color: var(--color-black);
  background: transparent;
  text-transform: uppercase;
  font-size: 12px;
}
.size-guide-button:hover { text-decoration: underline; }

.detail-purchase-actions {
  display: flex;
  align-items: flex-end;
  gap: 10px;
}

.detail-purchase-actions label {
  font-size: 13px;
}

.detail-purchase-actions select {
  display: block;
  width: 66px;
  height: 44px;
  margin-top: 5px;
  border: 1px solid #ccc;
  padding: 0 10px;
  background: white;
}

.detail-add-button {
  flex: 1;
  min-height: var(--control-height);
  padding: 10px 12px;
  border: 0;
  background: var(--color-action);
  color: var(--color-white);
  font-size: var(--text-control);
  font-weight: 700;
  text-transform: uppercase;
}

.detail-add-button:disabled {
  background: #666;
  cursor: default;
}

.purchase-success {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 12px;
  justify-content: space-between;
  margin: 0;
  padding: 10px 12px;
  font-size: 14px;
  font-weight: 700;
  border-inline-start: 3px solid #222529;
  background: #edf7f0;
  color: #222529;
}
.purchase-success a { text-decoration: underline; }

@media (max-width: 768px) {
  .size-options { max-width: none; }
  .size-options label { flex: 0 1 calc((100% - 24px) / 4); }
  .size-options span { min-height: 46px; }
}
</style>
