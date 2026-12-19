<script setup lang="ts">
import { defineAsyncComponent, nextTick, ref, watch } from 'vue'
import BaseLogo from '../atoms/BaseLogo.vue'
import BaseIcon from '../atoms/BaseIcon.vue'
const route = useRoute()
const AccountPanel = defineAsyncComponent(() => import('./AccountPanel.vue'))
const accountOpen = ref(false)
const accountButton = ref<HTMLButtonElement | null>(null)

async function closeAccount() {
  accountOpen.value = false
  await nextTick()
  accountButton.value?.focus()
}

watch(() => route.fullPath, () => { accountOpen.value = false })
const steps = [
  { name: 'cart', icon: 'bag', label: 'Sepet Özeti' },
  { name: 'checkout-delivery', icon: 'checkout-building', label: 'Teslimat ve Ödeme' },
  { name: 'checkout-summary', icon: 'checkout-summary', label: 'Sipariş Özeti' }
]
const activeStep = (step: typeof steps[number]) => route.name === step.name || (step.name === 'checkout-delivery' && ['checkout-payment', 'checkout-shipping'].includes(String(route.name)))
</script>

<template>
  <header class="checkout-header">

    <BaseLogo class="checkout-brand" />

    <nav class="steps" aria-label="Alışveriş adımları">
      <RouterLink
        v-for="step in steps"
        :key="step.name"
        :to="{ name: step.name }"
        :class="{ active: activeStep(step) }"
        :aria-current="activeStep(step) ? 'step' : undefined"
      ><BaseIcon :name="step.icon" :size="20" /> {{ step.label }}</RouterLink>
    </nav>

    <button ref="accountButton" type="button" class="account" aria-haspopup="dialog" :aria-expanded="accountOpen" @click="accountOpen = true">
      Hesabım <BaseIcon name="user" :size="17" />
    </button>
    <AccountPanel v-if="accountOpen" @close="closeAccount" />

  </header>
</template>

<style scoped>
.checkout-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  max-width: 1290px;
  margin: auto;
  padding: 0 30px;
  background: white;
}

.checkout-brand { width: min(170px, 100%); min-height: 36px; }
.checkout-brand :deep(img) { width: 34px; height: 34px; }
.checkout-brand :deep(.brand-name) { font-size: 17px; }
.checkout-brand :deep(.brand-subtitle) { font-size: 10px; }

.steps {
  display: flex;
  justify-content: space-evenly;
  align-items: center;
  position: relative;
  isolation: isolate;
  width: 58%;
  min-height: 70px;
}

.steps::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: #eee;
  clip-path: polygon(0 0, 100% 0, 98% 100%, 2% 100%);
}

.steps a {
  display: flex;
  align-items: center;
  gap: 7px;
  height: 70px;
  font-size: 14px;
  font-weight: bold;
}

.steps .active {
  border-bottom: 2px solid black;
}

.account {
  display: flex;
  align-items: center;
  gap: 6px;
  border: 0;
  background: transparent;
  font-size: 14px;
  font-weight: bold;
}

@media (max-width: 700px) {
  .checkout-header {
    padding: 0;
    flex-wrap: wrap;
  }

  .checkout-header > :first-child, .checkout-header .account { min-height: 75px; display: flex; align-items: center; }
  .checkout-header > :first-child { box-sizing: content-box; padding-inline-start: clamp(12px, 9vw, 56px); }
  .checkout-header .account { padding-inline-end: clamp(12px, 6vw, 32px); }
  .steps {
    order: 3;
    width: 100%;
  }
  .steps::before { clip-path: none; }

  .steps a {
    min-height: 78px;
    height: auto;
    flex-direction: column;
    justify-content: center;
    gap: 8px;
    font-size: clamp(12px, 3.7vw, 15px);
    text-align: center;
  }
  .steps svg { width: 20px; flex: none; }
}
</style>
