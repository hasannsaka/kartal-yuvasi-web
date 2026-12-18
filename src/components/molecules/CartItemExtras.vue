<script setup lang="ts">
defineProps({
  name: String,
  number: [String, Number],
  printTotal: String,
  giftTotal: String
})
</script>

<template>
  <details class="cart-extras">
    <summary>İlave Ürünler</summary>
    <dl>
      <template v-if="printTotal">
        <div><dt>İsim ve numara baskısı</dt><dd>{{ printTotal }}</dd></div>
        <div v-if="name"><dt>İsim</dt><dd>{{ name }}</dd></div>
        <div v-if="number !== undefined && number !== ''"><dt>Numara</dt><dd>{{ number }}</dd></div>
      </template>
      <div v-if="giftTotal"><dt>Hediye paketi</dt><dd>{{ giftTotal }}</dd></div>
    </dl>
  </details>
</template>

<style scoped>
.cart-extras { margin-top: 12px; padding: 8px 10px; border: 1px solid #ddd; background: #fafafa; font-size: 13px; }
.cart-extras summary { cursor: pointer; font-weight: 700; }
.cart-extras dl { margin: 8px 0 0; }
.cart-extras dl > div { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 12px; margin-top: 4px; }
.cart-extras dd { margin: 0; font-weight: 700; }
</style>
