<script setup lang="ts">
import type { PropType } from 'vue'
import type { CartItem } from '~/types/commerce'
import { computed, ref, onMounted, onBeforeUnmount } from 'vue'
import BaseIcon from '../atoms/BaseIcon.vue'
import CartProductLink from './CartProductLink.vue'
import CartItemExtras from '../molecules/CartItemExtras.vue'
import GiftPackageDialog from '../molecules/GiftPackageDialog.vue'
import GiftDeliveryDetails from '../molecules/GiftDeliveryDetails.vue'
import { getCartPriceParts, getGiftPackageTotal, giftPackage } from '../../data/cartPricing'
import { formatPrice } from '../../data/money'
import {
  useCartStore,
  getItemCampaignDiscount
} from '../../stores/cart'

const props = defineProps({
  item: {
    type: Object as PropType<CartItem>,
    required: true
  }
})

const cart = useCartStore()
const showRemoveConfirm = ref(false)
const removeWrapper = ref<HTMLElement | null>(null)
const giftDialog = ref<InstanceType<typeof GiftPackageDialog> | null>(null)
const prices = computed(() => getCartPriceParts(props.item))
const giftTotal = computed(() => getGiftPackageTotal(props.item))
const campaignDiscount = computed(() => getItemCampaignDiscount(props.item))

function closeOnOutsideClick(event: MouseEvent) {
  if (
    removeWrapper.value &&
    !removeWrapper.value.contains(event.target as Node | null)
  ) {
    showRemoveConfirm.value = false
  }
}

onMounted(() => {
  document.addEventListener(
    'click', closeOnOutsideClick, true
  )
})

onBeforeUnmount(() => {
  document.removeEventListener(
    'click', closeOnOutsideClick, true
  )
})

function decreaseItem() {
  if (props.item.quantity > 1) {
    cart.decreaseQuantity(props.item.id)
  } else {
    showRemoveConfirm.value = true
  }
}

function confirmRemove() {
  showRemoveConfirm.value = false
  cart.removeItem(props.item.id)
}
</script>

<template>
  <article class="cart-item">

    <CartProductLink class="cart-row-image" :item="item" image />

    <div class="details">

      <CartProductLink :item="item" />
      <GiftDeliveryDetails v-if="item.giftDelivery" :delivery="item.giftDelivery" />

      <p v-if="item.size">
        Beden: {{ item.size }}
      </p>

      <template v-if="!item.giftCard">
        <button class="gift" type="button" @click="item.giftWrap ? cart.setGiftWrap(item.id, false) : giftDialog?.open()">
          <BaseIcon name="gift" :size="17" />
          {{ item.giftWrap ? 'Hediye Paketini Kaldır' : 'Hediye Paketi Ekle' }}
        </button>
        <GiftPackageDialog ref="giftDialog" :name="giftPackage.name" :price="formatPrice(giftPackage.price)" @add="cart.setGiftWrap(item.id, true)" />
      </template>

      <CartItemExtras
        v-if="prices.printFee || giftTotal"
        :name="item.printName"
        :number="item.printNumber"
        :print-total="prices.printFee ? formatPrice(prices.printFee * item.quantity) : undefined"
        :gift-total="giftTotal ? formatPrice(giftTotal) : undefined"
      />

    </div>

    <div class="quantity">

      <button
        type="button"
        aria-label="Adedi azalt"
        @click="decreaseItem"
      >
        −
      </button>

      <span>{{ item.quantity }}</span>

      <button
        type="button"
        aria-label="Aynı ürünü ekle"
        @click="cart.duplicateItem(item.id)"
      >
        +
      </button>

    </div>

    <div class="item-prices">
      <small v-if="prices.printFee">Ana ürün</small>
      <strong>{{ formatPrice(prices.basePrice * item.quantity) }}</strong>
      <span v-if="prices.printFee || giftTotal" class="with-extras">
        {{ giftTotal ? 'Satır toplamı' : 'Baskı dahil' }} {{ formatPrice(item.price * item.quantity + giftTotal) }}
      </span>
    </div>

    <div
      class="remove-wrapper"
      ref="removeWrapper"
    >

      <button
        class="remove"
        aria-label="Ürünü kaldır"
        @click="showRemoveConfirm = !showRemoveConfirm"
      >
        <BaseIcon name="close" :size="19" />
      </button>

      <div
        v-if="showRemoveConfirm"
        class="remove-confirm"
      >

        <div class="confirm-title">
          <span class="warning-icon">⊘</span>
          Sepetten Çıkar
        </div>

        <div class="confirm-buttons">

          <button
            class="cancel-button"
            @click="showRemoveConfirm = false"
          >
            İptal
          </button>

          <button
            class="delete-button"
            @click="confirmRemove"
          >
            Sil
          </button>

        </div>

      </div>

    </div>

    <div
      v-if="campaignDiscount > 0"
      class="campaign-info"
    >
      <span>♢ Sepete Özel İndirim</span>

      {{ formatPrice(campaignDiscount) }}
    </div>

  </article>
</template>

<style scoped>
.cart-item {
  display: grid;
  grid-template-columns: 120px minmax(0, 1.15fr) auto minmax(0, .85fr) 20px;
  align-items: center;
  gap: 16px;
  padding: 25px 0;
  border-top: 1px solid #cccccc;
  min-height: 193px;
}

.cart-row-image {
  display: block;
  width: 120px;
}

.cart-row-image :deep(img),
.cart-row-image :deep(.cart-product-placeholder) {
  width: 100%;
  height: 130px;
  object-fit: contain;
}

.details {
  font-size: 15px;
  overflow-wrap: anywhere;
}

.details p {
  color: #999999;
  margin: 7px 0;
}

.gift {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  min-height: 32px;
  padding: 0;
  border: 0;
  background: transparent;
  color: #d71920;
  font-size: 13px;
  cursor: pointer;
}

.quantity {
  display: flex;
  align-items: center;
  background: #eee;
  border: 1px solid #cccccc;
}

.quantity span {
  min-width: 28px;
  text-align: center;
}

.quantity button,
.remove {
  border: none;
  background: transparent;
  padding: 8px;
  font-size: 18px;
  cursor: pointer;
}

.quantity button { min-width: 32px; min-height: 38px; padding: 4px; }
.quantity button:hover { background: #ededed; }
.remove { display: grid; place-items: center; padding: 4px; }
.item-prices { display: grid; gap: 3px; text-align: center; }
.item-prices small, .with-extras { font-size: 12px; color: #555; }

strong {
  font-size: 14px;
  white-space: nowrap;
}

.remove-wrapper {
  position: relative;
}

.remove-confirm {
  position: absolute;
  right: 0;
  bottom: 35px;
  width: 180px;
  padding: 12px;
  background: white;
  border-radius: 6px;
  box-shadow: 0 5px 25px rgba(0, 0, 0, 0.25);
  z-index: 20;
}

.confirm-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  white-space: nowrap;
}

.warning-icon {
  color: #ed244b;
  font-size: 25px;
}

.confirm-buttons {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 10px;
}

.confirm-buttons button {
  border: none;
  padding: 8px 14px;
  color: white;
  cursor: pointer;
  border-radius: 3px;
}

.cancel-button {
  background: black;
}

.delete-button {
  background: #ed244b;
}

.campaign-info {
  grid-column: 1 / -1;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
}

.campaign-info span {
  color: #ff6500;
}

@media (max-width: 700px) {
  .cart-item {
    grid-template-columns: auto minmax(0, 1fr) auto;
    gap: 8px 12px;
    padding-block: 20px;
  }

  .cart-row-image {
    width: clamp(78px, 31vw, 120px);
    grid-row: 1 / span 2;
  }

  .cart-row-image :deep(img),
  .cart-row-image :deep(.cart-product-placeholder) {
    height: 120px;
  }

  .details {
    overflow-wrap: anywhere;
  }

  .remove-wrapper {
    grid-column: 3;
    grid-row: 1;
    align-self: start;
  }

  .quantity {
    grid-column: 2;
    grid-row: 2;
    justify-self: start;
  }

  .item-prices {
    grid-column: 3;
    grid-row: 2;
    justify-self: end;
  }
}
</style>
