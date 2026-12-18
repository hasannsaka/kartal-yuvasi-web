<script setup lang="ts">
import { giftCardArtwork } from '../../data/giftCardArtwork'

const { card, logo } = giftCardArtwork
defineProps({ amount: { type: String, default: '' } })
</script>

<template>
  <div class="gift-card-art">
    <div class="gift-card-photo">
      <img :src="card.src" :width="card.width" :height="card.height" alt="" decoding="async" />
    </div>
    <div class="gift-card-imprint">
      <img class="gift-card-logo" :src="logo.src" :width="logo.width" :height="logo.height" alt="" decoding="async" />
      <span aria-hidden="true">KARTAL ATÖLYE</span>
      <strong aria-hidden="true">GIFT CARD</strong>
      <output class="gift-card-amount" aria-label="Kart üzerindeki tutar">{{ amount }}</output>
    </div>
  </div>
</template>

<style scoped>
.gift-card-art {
  position: relative; isolation: isolate; overflow: hidden;
  display: grid; justify-items: end;
  width: min(340px, 100%); aspect-ratio: 34 / 19; margin-inline: auto; padding-inline-end: 12px;
  border-radius: 20px; background: #121212;
}
.gift-card-photo { position: absolute; inset: 0; z-index: -1; overflow: hidden; }
.gift-card-photo img {
  display: block; width: 100%; height: 100%;
  object-fit: contain; object-position: left center;
}
.gift-card-imprint { align-self: start; display: grid; justify-items: center; width: 34%; margin-top: 12.2%; }
.gift-card-logo { width: 30px; height: auto; margin-bottom: 10px; }
.gift-card-imprint span { color: #fff; font-size: 12px; }
.gift-card-imprint strong { font-size: clamp(10px, 3vw, 13px); line-height: 1.25; }
.gift-card-amount { min-height: 20px; margin-top: 10px; color: white; font-size: clamp(12px, 3.8vw, 16px); font-weight: 700; }
.gift-card-amount:empty { visibility: hidden; }
</style>
