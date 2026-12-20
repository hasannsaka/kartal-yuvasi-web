<script setup lang="ts">
import ProductRating from '../atoms/ProductRating.vue'
import { ref, watch } from 'vue'
import { useAuthStore } from '../../stores/auth'
import type { Review } from '~/types/commerce'
import { useUserData } from '~/composables/useUserData'
import { useFormValidation } from '~/composables/useFormValidation'

const props = defineProps<{ slug: string }>()
const auth = useAuthStore()
const route = useRoute()
const { data: reviews, loading, error: loadError, refresh } = useUserData(() => auth.reviews(props.slug), [] as Review[])
const { error, busy, submit } = useFormValidation()
const text = ref('')
const rating = ref(5)
watch(reviews, rows => {
  const own = rows.find(review => review.uid === auth.uid)
  text.value = own?.text ?? ''
  rating.value = own?.rating ?? 5
})
async function post() {
  if (text.value.trim().length < 5) { error.value = 'Yorum en az 5 karakter olmalı.'; return }
  if (await submit(() => auth.saveReview(props.slug, text.value.trim(), rating.value), 'Yorum kaydedilemedi.')) await refresh()
}
</script>

<template>
  <section class="market-panel">
    <h2>Ürün yorumları</h2>
    <p v-if="loading" role="status">Yorumlar yükleniyor…</p>
    <p v-else-if="loadError" role="alert">{{ loadError }} <button v-if="auth.available" type="button" @click="refresh">Tekrar dene</button></p>
    <p v-else-if="!reviews.length">Bu ürün için henüz yorum yok.</p>
    <ul v-else class="market-list">
      <li v-for="review in reviews" :key="review.id"><strong>{{ review.author }}</strong> · <ProductRating :value="review.rating" /><p>{{ review.text }}</p></li>
    </ul>
    <form v-if="auth.uid" class="market-form" @submit.prevent="post">
      <label>Değerlendirme<select v-model.number="rating"><option v-for="n in 5" :key="n" :value="n">{{ n }} / 5</option></select></label>
      <label>Yorum<textarea v-model.trim="text" maxlength="600" required /></label>
      <p v-if="error" role="alert">{{ error }}</p>
      <button class="market-button" :disabled="busy">Yorumu kaydet</button>
    </form>
    <NuxtLink v-else :to="{ path: '/giris', query: { next: route.fullPath } }" class="market-link">Yorum yazmak için giriş yap</NuxtLink>
  </section>
</template>
