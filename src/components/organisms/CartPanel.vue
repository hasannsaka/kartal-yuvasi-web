<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { useCartStore } from '../../stores/cart'
import { useRouter } from 'vue-router'
import CartProductLink from './CartProductLink.vue'
import BaseIcon from '../atoms/BaseIcon.vue'
import { getGiftPackageTotal } from '../../data/cartPricing'
import { formatPrice } from '../../data/money'

const router = useRouter()
const cart = useCartStore()
const emit = defineEmits(['close'])
const closeButton = ref<HTMLButtonElement | null>(null)
const pendingRemove = ref<string | null>(null)
const previousFocus = import.meta.client ? document.activeElement as HTMLElement | null : null

onMounted(() => closeButton.value?.focus())
onUnmounted(() => previousFocus?.focus())

function confirmRemove() {
  if (pendingRemove.value) cart.removeItem(pendingRemove.value)
  pendingRemove.value = null
  closeButton.value?.focus()
}

function goToCart() {
  emit('close')
  router.push('/c/cart-summary')
}
</script>

<template>
  <Teleport to="body">

    <div
      class="cart-overlay"
      @click.self="emit('close')"
      @keydown.esc="pendingRemove ? pendingRemove = null : emit('close')"
    >

      <div class="cart-panel" aria-label="Sepetim" role="region">

        <div class="cart-header">

          <div>
            <strong>Sepetim</strong>
            {{ cart.totalQuantity }} Ürün
          </div>

          <button
            ref="closeButton"
            type="button"
            class="close-button"
            aria-label="Sepet panelini kapat"
            @click="emit('close')"
          >
            ×
          </button>

        </div>

        <div
          v-if="!cart.items.length"
          class="empty-cart"
        >
          <BaseIcon name="bag" :size="40" />
          <span>Sepetiniz şu anda boş.</span>
        </div>

        <div v-else class="cart-items">

          <div
            v-for="item in cart.items"
            :key="item.id"
            class="cart-item"
          >

            <CartProductLink class="cart-row-image" :item="item" image @select="emit('close')" />

            <div class="item-info">

              <CartProductLink :item="item" @select="emit('close')" />

              <div class="item-details">
                Beden: {{ item.size || '-' }}

                <span>
                  Adet: {{ item.quantity }}
                </span>
              </div>

              <div
                v-if="item.printName || item.printNumber"
                class="item-details"
              >
                {{ item.printName }}
                {{ item.printNumber }}
              </div>

              <strong>
                {{ formatPrice(item.price * item.quantity + getGiftPackageTotal(item)) }}
              </strong>

            </div>

            <button
              type="button"
              class="remove-button"
              aria-label="Ürünü sepetten çıkar"
              :aria-expanded="pendingRemove === item.id"
              @click="pendingRemove = pendingRemove === item.id ? null : item.id"
            >
              ×
            </button>

            <div v-if="pendingRemove === item.id" class="remove-confirmation" aria-label="Ürünü kaldırma onayı" role="group">
              <span>Sepetten çıkarılsın mı?</span>
              <button type="button" @click="pendingRemove = null">İptal</button>
              <button type="button" @click="confirmRemove">Sil</button>
            </div>

          </div>

        </div>

        <div class="cart-footer">

          <div class="total">
            <strong>Toplam</strong>

            <strong>
              {{ formatPrice(cart.finalPrice) }}
            </strong>
          </div>

          <button
            class="continue-button"
            @click="goToCart"
          >
            SEPETİME GİT
          </button>

        </div>

      </div>

    </div>

  </Teleport>
</template>

<style scoped>
.cart-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.35);
  z-index: 9999;
}

.cart-panel {
  position: absolute;
  top: 10px;
  right: 10px;
  width: 420px;
  max-width: calc(100% - 20px);
  max-height: calc(100dvh - 20px);
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  overscroll-behavior: contain;
  background: white;
  color: black;
  box-shadow: var(--shadow-panel);
}

.cart-header {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: space-between;
  background: #eeeeee;
  padding: 18px 20px;
  font-size: 17px;
}

.close-button,
.remove-button {
  background: transparent;
  border: none;
  cursor: pointer;
  font-size: 25px;
}

.cart-items {
  max-height: min(400px, 55vh);
  min-height: min(180px, 30vh);
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 15px;
}

.cart-item {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 15px;
  padding: 15px 0;
  font-size: 14px;
}

.cart-row-image {
  display: block;
  flex: 0 0 85px;
}

.cart-row-image :deep(img),
.cart-row-image :deep(.cart-product-placeholder) {
  width: 100%;
  height: 105px;
  object-fit: contain;
}

.item-info {
  flex: 1;
  min-width: 0;
  overflow-wrap: anywhere;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.item-details {
  color: #888888;
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 2px 8px;
}

.remove-button {
  font-size: 20px;
}

.remove-confirmation { display: flex; flex: 1 0 100%; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: 8px; }
.remove-confirmation button { min-height: 36px; padding: 0 10px; border: 1px solid #aaa; background: white; }
.remove-confirmation button:last-child { border-color: #222; background: #222; color: white; }

.empty-cart {
  display: grid;
  justify-items: center;
  gap: 10px;
  margin: 14px;
  padding: 32px 16px;
  background: var(--color-gray-100);
  text-align: center;
}

.cart-footer {
  flex-shrink: 0;
  border-top: 1px solid #eeeeee;
  padding: 20px;
}

.total {
  display: flex;
  justify-content: space-between;
  margin-bottom: 15px;
}

.continue-button {
  width: 100%;
  background: var(--color-action);
  color: white;
  padding: 15px;
  border: none;
  font-weight: bold;
  cursor: pointer;
}

@media (max-width: 480px) {
  .cart-panel {
    top: 8px;
    right: 8px;
    width: calc(100% - 16px);
    max-width: none;
    max-height: calc(100dvh - 16px);
  }

  .cart-header,
  .cart-footer {
    padding: 12px;
  }

  .cart-items {
    padding: 0 12px;
  }

  .cart-item {
    gap: 10px;
  }

  .cart-row-image {
    flex-basis: 60px;
  }

  .cart-row-image :deep(img),
  .cart-row-image :deep(.cart-product-placeholder) {
    height: 76px;
  }
}

@media (max-height: 520px) {
  .cart-items {
    min-height: 0;
  }
}
</style>
