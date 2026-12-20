<script setup lang="ts">
import type { CartItem, JerseyAudience } from '~/types/commerce'
import { formatPrice, isValidPrice, toCents } from '../../data/money'
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import JerseyOption from '../molecules/JerseyOption.vue'
import JerseyDropdown from '../molecules/JerseyDropdown.vue'
import JerseyPrintOptions from './JerseyPrintOptions.vue'
import JerseyPrintPreview from '../molecules/JerseyPrintPreview.vue'
import JerseyConfirmation from '../molecules/JerseyConfirmation.vue'
import WarningToast from '../molecules/WarningToast.vue'
import { useJerseyPrint } from '../../composables/useJerseyPrint'
import { useCartStore } from '../../stores/cart'
import { jerseyPrintFee } from '../../data/jerseyPricing'
import { jerseyLeagueOptions, jerseyQuantityOptions, jerseySizes, jerseyVariants } from '../../data/jerseyVariants'
import { findJerseyProduct } from '../../data/productDetails'

const cart = useCartStore()
const mobileMedia = import.meta.client ? window.matchMedia('(max-width: 800px)') : undefined
const mobile = ref(false)
const mobileStep = ref(1)
const formPanel = ref<HTMLDialogElement | null>(null)

const selectedJersey = ref(jerseyVariants[0])
const gender = ref<JerseyAudience>('Erkek')
const league = ref('Süper Lig')
const size = ref('')
const {
  mode, player, customName, customNumber, printName, printNumber,
  hasPrint: showBack, validationMessage
} = useJerseyPrint()
const quantity = ref(1)

const pendingItem = ref<CartItem | null>(null)
const warning = ref('')

function updateViewport() { mobile.value = mobileMedia?.matches ?? false }
function openDesigner() {
  mobileStep.value = 1
  formPanel.value?.showModal()
}
function closeDesigner() { formPanel.value?.close() }

onMounted(() => { updateViewport(); mobileMedia?.addEventListener('change', updateViewport) })
onBeforeUnmount(() => mobileMedia?.removeEventListener('change', updateViewport))

const frontImage = computed(() =>
  gender.value === 'Erkek'
    ? selectedJersey.value.front
    : selectedJersey.value.childFront
)

const jerseyImage = computed(() => {
  const jersey = selectedJersey.value

  if (gender.value === 'Çocuk') {
    return showBack.value
      ? jersey.childBack
      : jersey.childFront
  }

  return showBack.value
    ? jersey.back
    : jersey.front
})

const product = computed(() => findJerseyProduct(gender.value, selectedJersey.value.id))
const price = computed(() => {
  const basePrice = product.value?.price
  if (!isValidPrice(basePrice)) return undefined
  return (toCents(basePrice) + toCents(showBack.value ? jerseyPrintFee : 0)) / 100
})

const sizes = computed(() => jerseySizes[gender.value].map(label => ({ label, value: label })))

watch(gender, () => {
  size.value = ''
})

watch(
  [
    gender, selectedJersey, league, size,
    mode, player, customName, customNumber, quantity
  ],
  () => {
    warning.value = ''
  }
)

// Sepete Ekle butonu sadece onay penceresini açar.
function requestAddToCart() {
  if (!size.value) {
    warning.value = 'Lütfen ürün bedenini seçin'
    return
  }

  if (validationMessage.value) {
    warning.value = validationMessage.value
    return
  }

  const jersey = product.value
  if (!jersey || price.value === undefined) {
    warning.value = 'Geçerli ürün fiyatı bulunmuyor.'
    return
  }
  warning.value = ''
  pendingItem.value = {
    productId: jersey.id,
    slug: jersey.slug,
    id: JSON.stringify([
      'custom-jersey',
      selectedJersey.value.id,
      gender.value,
      league.value,
      size.value,
      printName.value,
      printNumber.value
    ]),
    name: jersey.name,
    image: frontImage.value,
    price: price.value,
    basePrice: jersey.price,
    printFee: showBack.value ? jerseyPrintFee : 0,
    quantity: quantity.value,
    size: size.value,
    gender: gender.value,
    league: league.value,
    jerseyVariantId: selectedJersey.value.id,
    jerseyType: selectedJersey.value.name,
    printName: printName.value,
    printNumber: printNumber.value
  }
}

// Düzenle butonu
function closeConfirm() {
  pendingItem.value = null
}

// Sadece Uygula butonu gerçekten sepete ekler.
function applyProduct() {
  if (!pendingItem.value) return

  const product = { ...pendingItem.value }

  pendingItem.value = null

  cart.addItem(product)
  if (mobile.value) closeDesigner()
}
</script>

<template>
  <section id="forma-tasarla" class="jersey-section">

    <div v-if="mobile" class="jersey-mobile-entry">
      <h2>Formanı Tasarla</h2>
      <button type="button" class="add-button" @click="openDesigner">Forma Tasarla</button>
    </div>

    <component :is="mobile ? 'dialog' : 'div'" ref="formPanel" class="jersey-panel" :aria-label="mobile ? 'Forma tasarla' : undefined">
      <header v-if="mobile" class="designer-header">
        <h2>Forma Tasarla</h2>
        <button type="button" aria-label="Forma tasarımını kapat" @click="closeDesigner">×</button>
      </header>
      <div class="jersey-container">

      <div class="jersey-preview">
        <div class="jersey-stage">

          <img
            v-if="jerseyImage"
            class="jersey-image"
            :src="jerseyImage"
            :alt="selectedJersey.name"
            loading="lazy"
            decoding="async"
          />
          <div v-else class="jersey-image jersey-image-placeholder">
            <span>Görsel bekleniyor</span>
            <strong v-if="showBack">{{ printName }} {{ printNumber }}</strong>
          </div>

          <JerseyPrintPreview
            v-if="showBack && jerseyImage"
            :print-name="printName"
            :print-number="printNumber"
            :white="selectedJersey.id === 'away'"
          />
        </div>
      </div>

      <form
        class="jersey-form"
        novalidate
        @submit.prevent="requestAddToCart"
      >

        <h2 v-if="!mobile">Formanı Tasarla</h2>

        <div v-show="!mobile || mobileStep === 1" class="gender-options">
          <label>
            <input type="radio" value="Erkek" v-model="gender" />
            ERKEK
          </label>

          <label>
            <input type="radio" value="Çocuk" v-model="gender" />
            ÇOCUK
          </label>
        </div>

        <div v-show="!mobile || mobileStep === 1" class="jersey-options">
          <JerseyOption
            v-for="jersey in jerseyVariants"
            :key="jersey.id"
            :option="gender === 'Çocuk' ? { ...jersey, image: jersey.childFront } : jersey"
            :active="selectedJersey.id === jersey.id"
            @select="selectedJersey = jersey"
          />
        </div>

        <button v-if="mobile && mobileStep === 1" type="button" class="add-button mobile-next" @click="mobileStep = 2">Seçimlere geç</button>

        <div v-show="!mobile || mobileStep === 2" class="jersey-form-controls">
          <JerseyDropdown v-model="league" label="Lig" :options="jerseyLeagueOptions" />
          <JerseyDropdown v-model="size" label="Beden" placeholder="Beden Seçin" :options="sizes" />

          <JerseyPrintOptions
          v-model:mode="mode"
          v-model:player="player"
          v-model:custom-name="customName"
          v-model:custom-number="customNumber"
          />

          <p v-if="mobile && warning" class="designer-warning" role="alert">{{ warning }}</p>
          <div class="purchase-row">

          <strong>{{ price === undefined ? 'Fiyat bilgisi yok' : formatPrice(price) }}</strong>

          <JerseyDropdown v-model="quantity" class="jersey-quantity" label="Adet" :options="jerseyQuantityOptions" />

          <button type="submit" class="add-button">
            SEPETE EKLE
          </button>

          </div>
          <button v-if="mobile" class="designer-back" type="button" @click="mobileStep = 1">Forma seçimine dön</button>
        </div>

      </form>

      </div>
    </component>

    <WarningToast v-if="warning && !mobile" :message="warning" @close="warning = ''" />

    <JerseyConfirmation
      v-if="pendingItem"
      :item="pendingItem"
      :target="mobile ? formPanel ?? undefined : undefined"
      @close="closeConfirm"
      @confirm="applyProduct"
    />

  </section>
</template>

<style scoped>
.jersey-section {
  background: #eeeeee;
  margin-bottom: 60px;
}

.jersey-container {
  max-width: 1400px;
  margin: auto;
  display: grid;
  grid-template-columns: 58% 42%;
  align-items: center;
}

.jersey-preview {
  position: relative;
  min-height: 600px;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px 65px;
  overflow: hidden;
  box-sizing: border-box;
}

.jersey-preview::before {
  content: '';
  position: absolute;
  inset: 0;
  background: black url('/images/campaigns/designer-tunnel.webp')
    center top / cover no-repeat;
  clip-path: polygon(10% 0, 100% 0, 90% 100%, 0 100%);
}

.jersey-stage {
  position: relative;
  container-type: inline-size;
  width: 100%;
  max-width: 510px;
  aspect-ratio: 5 / 6;
}

.jersey-image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.jersey-image-placeholder {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 8px;
  color: #555;
  background: #f1f1f1;
}

.jersey-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 30px 40px;
  min-width: 0;
}
.jersey-form-controls { display: flex; flex-direction: column; min-width: 0; gap: 16px; }

h2 {
  font-size: var(--text-section-title);
  line-height: var(--line-section-title);
  margin: 0;
}

.gender-options {
  display: flex;
  gap: 25px;
  font-size: 14px;
}

.gender-options label {
  display: flex;
  align-items: center;
  gap: 7px;
  cursor: pointer;
}

.gender-options input {
  accent-color: black;
}

.jersey-options {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.purchase-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.purchase-row strong {
  font-size: 22px;
  white-space: nowrap;
}

.jersey-quantity {
  width: 88px;
}

.add-button {
  flex: 1;
  background: #212529;
  color: white;
  border: none;
  min-height: 45px;
  padding: 8px 14px;
  font-weight: bold;
  cursor: pointer;
}

@media (max-width: 800px) {
  div.jersey-panel { display: none; }
  .jersey-mobile-entry { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; justify-content: space-between; max-width: 480px; padding: 20px; margin: auto; }
  .jersey-mobile-entry .add-button { flex: 0 0 auto; }
  dialog.jersey-panel { position: fixed; inset: 0; width: min(100%, 640px); max-width: none; height: 100%; max-height: 100dvh; margin: 0 auto; padding: 0; border: 0; background: #eee; }
  dialog.jersey-panel::backdrop { background: #0009; }
  .designer-header { display: flex; align-items: center; justify-content: space-between; padding: 8px 16px; background: var(--color-action); color: var(--color-white); }
  .designer-header h2 { font-size: 20px; }
  .designer-header button { width: 44px; height: 44px; border: 0; background: transparent; color: inherit; font-size: 26px; }
  .jersey-container {
    grid-template-columns: 1fr;
  }

  .jersey-preview {
    min-height: 0;
    padding: 20px 40px;
  }

  .jersey-preview::before {
    clip-path: none;
  }

  .jersey-stage {
    max-width: min(350px, 44dvh);
  }

  .jersey-form {
    padding: 25px 15px;
  }

  .purchase-row {
    flex-wrap: wrap;
  }

  .add-button { flex-basis: 130px; }
  .add-button.mobile-next { flex-basis: auto; }
  .designer-back { align-self: start; min-height: 40px; border: 0; background: none; text-decoration: underline; }
  .designer-warning { color: var(--color-red); margin: 0; }

}
</style>
