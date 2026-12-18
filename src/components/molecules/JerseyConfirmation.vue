<script setup lang="ts">
import type { PropType } from 'vue'
import type { CartItem } from '~/types/commerce'
import { onMounted, onUnmounted, ref } from 'vue'

defineProps({
  item: { type: Object as PropType<CartItem>, required: true },
  previewImage: String,
  target: Object as PropType<HTMLElement>
})

defineEmits(['close', 'confirm'])

const closeButton = ref<HTMLButtonElement | null>(null)
let previousFocus: HTMLElement | undefined

onMounted(() => {
  previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : undefined
  closeButton.value?.focus()
})

onUnmounted(() => {
  if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true })
})
</script>

<template>
  <Teleport :to="target || 'body'">
    <div
      class="confirm-overlay"
      @click.self="$emit('close')"
      @keydown.esc.stop.prevent="$emit('close')"
    >

      <div
        class="confirm-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Ürün onayı"
      >

        <div class="confirm-header">
          <strong>UYARI</strong>

          <button ref="closeButton" type="button" aria-label="Onayı kapat" @click="$emit('close')">
            ×
          </button>
        </div>

        <div class="confirm-body">

          <div class="confirm-product">
            <img
              v-if="previewImage || item.image"
              :src="previewImage || item.image"
              :alt="item.name"
            />

            <strong v-if="item.printName">
              {{ item.printName }}
              {{ item.printNumber }}
            </strong>
          </div>

          <div class="confirm-content">

            <h3>{{ item.printName || item.printNumber ? 'KİŞİYE ÖZEL ÜRÜN HAZIR' : 'FORMA SEÇİMİ HAZIR' }}</h3>

            <p v-if="item.printName || item.printNumber">
              Kişiye özel ürünlerde iade ve değişim
              yapılmamaktadır. Lütfen bilgilerinizin
              doğru olduğundan emin olun.
            </p>
            <p v-else>Seçtiğin formayı sepete eklemek için onayla.</p>

            <div class="confirm-actions">

              <button
                type="button"
                class="edit-button"
                @click="$emit('close')"
              >
                DÜZENLE
              </button>

              <button
                type="button"
                class="apply-button"
                @click="$emit('confirm')"
              >
                UYGULA
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  </Teleport>
</template>

<style scoped>
.confirm-overlay {
  position: fixed;
  inset: 0;
  z-index: 10000;
  background: rgba(0, 0, 0, 0.35);
}

.confirm-panel {
  position: absolute;
  right: 12px;
  top: 12px;
  width: 580px;
  max-width: calc(100% - 24px);
  max-height: calc(100dvh - 24px);
  overflow-y: auto;
  background: white;
  color: black;
}

.confirm-header {
  background: #eeeeee;
  padding: 18px 25px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 19px;
}

.confirm-header button {
  background: transparent;
  border: none;
  font-size: 28px;
  cursor: pointer;
}

.confirm-body {
  display: grid;
  grid-template-columns: 34% 1fr;
  align-items: center;
  gap: 20px;
  padding: 25px;
}

.confirm-product {
  text-align: center;
  font-size: 13px;
}

.confirm-product img {
  width: 100%;
  height: 180px;
  object-fit: contain;
}

.confirm-content h3 {
  font-size: 20px;
  margin: 0 0 12px;
}

.confirm-content p {
  font-size: 15px;
  line-height: 1.5;
  margin: 0 0 25px;
}

.confirm-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.confirm-actions button {
  padding: 14px 10px;
  font-size: 14px;
  font-weight: bold;
  cursor: pointer;
}

.edit-button {
  background: white;
  color: black;
  border: 1px solid black;
}

.apply-button {
  background: #212529;
  color: white;
  border: 1px solid #212529;
}

@media (max-width: 800px) {
  .confirm-body {
    grid-template-columns: 1fr;
  }

  .confirm-product img {
    height: 130px;
  }
}
</style>
