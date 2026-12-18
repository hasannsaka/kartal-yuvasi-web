<script setup lang="ts">
import { ref } from 'vue'
import CheckoutTemplate from '../components/templates/CheckoutTemplate.vue'
import ConfirmDialog from '../components/molecules/ConfirmDialog.vue'
import BaseIcon from '../components/atoms/BaseIcon.vue'
import CartItem from '../components/organisms/CartItem.vue'
import CartSummary from '../components/organisms/CartSummary.vue'
import { useCartStore } from '../stores/cart'

const cart = useCartStore()

const clearConfirm = ref<InstanceType<typeof ConfirmDialog> | null>(null)
const advantageTrack = ref<HTMLElement | null>(null)
const activeAdvantage = ref(0)

function updateAdvantage() {
  const track = advantageTrack.value
  if (track?.clientWidth) activeAdvantage.value = Math.round(track.scrollLeft / track.clientWidth)
}

function showAdvantage(index: number) {
  const track = advantageTrack.value
  if (track) track.scrollTo({ left: index * track.clientWidth })
}
</script>

<template>
  <CheckoutTemplate>
    <main class="cart-page" :class="{ 'cart-is-empty': !cart.items.length }">

      <div ref="advantageTrack" class="advantages" @scroll.passive="updateAdvantage">

        <div class="advantage">
          <strong>Ücretsiz İade</strong>
          <p>
            30 gün boyunca dilediğiniz zaman iade etme fırsatı
          </p>
        </div>

        <div class="advantage">
          <strong>Yeni Sezon Formalarında Taksit İmkanı</strong>
          <p>
            Tüm alışverişlerde anlaşmalı bankaların kredi
            kartlarına 3 taksit avantajı!
          </p>
        </div>

        <div class="advantage">
          <strong>Ücretsiz Kargo</strong>
          <p>
            Yurt içi 1750 TL ve üzeri alışverişlerde
            kargo ÜCRETSİZ!
          </p>
        </div>

      </div>
      <div class="advantage-pagination" aria-label="Sepet avantajları">
        <button v-for="index in 3" :key="index" type="button" :aria-label="index + '. avantaj'"
          :aria-pressed="activeAdvantage === index - 1" @click="showAdvantage(index - 1)"><span></span></button>
      </div>

      <div v-if="cart.items.length" class="cart-layout">

        <div class="cart-list">

          <CartItem
            v-for="item in cart.items"
            :key="item.id"
            :item="item"
          />

          <div class="cart-actions">

            <RouterLink to="/">
              ‹ Alışverişe devam et
            </RouterLink>

            <button
              type="button"
              @click="clearConfirm?.open()"
            >
              × Sepeti Boşalt
            </button>

          </div>

          <label class="bag-option">

            <input
              type="checkbox"
              v-model="cart.bagRequested"
            />

            Bez Çanta / Plastik Poşet istiyorum.

          </label>

        </div>

        <CartSummary />

      </div>

      <div v-else class="empty">
        <BaseIcon name="bag" :size="64" />
        <p>Sepetiniz Henüz Boş</p>
        <RouterLink to="/">Alışverişe Başla</RouterLink>
      </div>

    </main>

    <ConfirmDialog ref="clearConfirm" title="Sepeti boşaltma onayı" @confirm="cart.clearCart()">
      Sepetinizi boşaltmak istediğinize emin misiniz?
    </ConfirmDialog>
  </CheckoutTemplate>

</template>

<style scoped>
.cart-page {
  max-width: 1200px;
  margin: 20px auto 50px;
  padding: 0 20px;
}

.advantages {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-bottom: 24px;
}

.advantage {
  border: 1px solid #ddd;
  padding: 14px;
  font-size: 14px;
}

.advantage strong {
  color: #d71920;
}

.advantage p {
  margin: 8px 0 0;
  line-height: 1.5;
}
.advantage-pagination { display: none; }

.cart-layout {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
  gap: 25px;
  align-items: start;
}

.cart-actions {
  display: flex;
  justify-content: space-between;
  border-top: 1px solid #cccccc;
  padding: 30px 10px;
  font-size: 14px;
}

.cart-actions a {
  color: black;
  text-decoration: none;
}

.cart-actions button {
  border: none;
  background: transparent;
  cursor: pointer;
}

.bag-option {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #eeeeee;
  padding: 20px;
  font-size: 14px;
}

.empty {
  display: grid;
  justify-items: center;
  grid-template-rows: 64px 1fr auto;
  align-items: center;
  gap: 18px;
  text-align: center;
  min-height: 296px;
  padding: 48px 16px 40px;
  background: #ededed;
}

.empty p {
  margin: 0;
  font-weight: 400;
}

.empty a {
  display: grid;
  place-items: center;
  min-height: 32px;
  min-width: 134px;
  padding: 4px 12px;
  border: 1px solid #555;
  background: transparent;
  font-size: 13px;
}

@media (min-width: 801px) {
  .cart-is-empty { max-width: 1216px; margin-top: 16px; }
  .cart-is-empty .advantages { display: none; }
  .advantages { gap: 20px; margin-bottom: 44px; }
  .advantage { min-height: 110px; padding: 20px; }
}

@media (max-width: 800px) {
  .cart-layout { grid-template-columns: 1fr; }
  .cart-page { padding-inline: 12px; }
  .advantages { grid-template-columns: none; grid-auto-flow: column; grid-auto-columns: 100%; gap: 0; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; margin-bottom: 0; }
  .advantages::-webkit-scrollbar { display: none; }
  .advantage { min-height: 110px; scroll-snap-align: start; padding: 20px; }
  .advantage-pagination { display: flex; justify-content: center; margin: 6px 0 31px; }
  .advantage-pagination button { display: grid; place-items: center; width: 24px; height: 24px; padding: 0; border: 0; background: transparent; }
  .advantage-pagination span { width: 5px; height: 5px; border-radius: 50%; background: #bbb; }
  .advantage-pagination [aria-pressed="true"] span { background: #222; }
  .cart-is-empty .empty { margin-inline: -12px; }
}
</style>
