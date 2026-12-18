<script setup lang="ts">
import { nextTick, ref } from 'vue'
import { jerseyPrintFee } from '../../data/jerseyPricing'
import { informationLink } from '../../data/serviceNavigation'
import BaseIcon from '../atoms/BaseIcon.vue'

const isOpen = ref(false)
const trigger = ref<HTMLElement | null>(null)
const close = ref<HTMLElement | null>(null)

async function toggle() {
  isOpen.value = !isOpen.value
  await nextTick()
  if (isOpen.value) close.value?.focus()
  else trigger.value?.focus()
}
</script>

<template>
  <div class="support-widget" @keydown.esc.stop="isOpen && toggle()">
    <section v-if="isOpen" id="local-support" class="support-panel" aria-labelledby="support-title">
      <header>
        <h2 id="support-title">Destek</h2>
        <button ref="close" type="button" aria-label="Desteği kapat" @click="toggle">×</button>
      </header>
      <details>
        <summary>Formayı nasıl özelleştiririm?</summary>
        <p>Forma detayında bedenini seç ve Formanızı Özelleştirin seçeneğini aç. İsim ve numara baskısı {{ jerseyPrintFee }} TL.</p>
      </details>
      <details>
        <summary>Sepetime nasıl ulaşırım?</summary>
        <p><RouterLink :to="{ name: 'cart' }">Sepet özeti</RouterLink> üzerinden ürünlerini görebilirsin.</p>
      </details>
      <p><RouterLink :to="{ name: 'help' }" @click="toggle">Yardım sayfasına git</RouterLink></p>
      <p><RouterLink :to="informationLink('sikca-sorulan-sorular')" @click="toggle">Sıkça Sorulan Sorular</RouterLink></p>
    </section>
    <button ref="trigger" class="support-trigger" type="button" :aria-expanded="isOpen" :aria-controls="isOpen ? 'local-support' : undefined" @click="toggle">
      <BaseIcon name="chat" :size="20" /> Destek
    </button>
  </div>
</template>

<style scoped>
.support-widget { position: fixed; z-index: 12; inset: auto 14px 14px auto; text-align: right; }
.support-trigger { display: inline-flex; align-items: center; gap: 6px; min-height: 34px; background: var(--color-white); color: var(--color-black); border: 1px solid var(--color-border); border-radius: 5px; padding: 5px 10px; font-size: var(--text-nav); font-weight: var(--font-weight-semibold); box-shadow: 0 2px 6px #0002; }
.support-panel { width: min(320px, calc(100vw - 28px)); max-height: 65vh; overflow: auto; margin-bottom: 8px; padding: 14px; background: var(--color-white); border: 1px solid var(--color-border); box-shadow: var(--shadow-panel); text-align: left; }
.support-panel header { display: flex; align-items: center; justify-content: space-between; }
.support-panel header button { background: transparent; border: 0; font-size: 25px; }
.support-panel h2 { margin: 0; font-size: 18px; }
.support-panel details { border-top: 1px solid #ddd; margin-top: 10px; padding-top: 10px; font-size: 14px; }
.support-panel summary { cursor: pointer; }
.support-panel a { text-decoration: underline; }
@media (max-width: 768px) {
  .support-widget { position: static; display: grid; justify-items: end; padding: 8px var(--storefront-gutter); }
  .support-trigger { min-height: 36px; }
}
</style>
