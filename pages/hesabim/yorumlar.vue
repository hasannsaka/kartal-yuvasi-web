<script setup lang="ts">
import { useAuthStore } from '~/src/stores/auth'
import type { Review } from '~/types/commerce'
definePageMeta({ layout: 'account', middleware: 'auth' })
useSeoMeta({ title: 'Yorumlarım', robots: 'noindex' })
const auth = useAuthStore()
const { data: reviews, loading, error, refresh } = useUserData(() => auth.reviews(), [] as Review[])
const action = useFormValidation()
async function remove(id: string) {
  if (await action.submit(() => auth.removeReview(id), 'Yorum silinemedi.')) await refresh()
}
</script>

<template>

    <section>
      <h1>Yorumlarım</h1>
      <p v-if="loading" role="status">Yorumlar yükleniyor…</p>
      <p v-else-if="error" role="alert">{{ error }} <button type="button" @click="refresh">Tekrar dene</button></p>
      <p v-else-if="!reviews.length">Henüz yorumunuz yok.</p>
      <p v-if="action.error.value" role="alert">{{ action.error.value }}</p>
      <article v-for="item in loading || error ? [] : reviews" :key="item.id" class="market-panel">
        <NuxtLink class="market-link" :to="'/urunler/' + item.productSlug">Ürünü görüntüle ve yorumu düzenle</NuxtLink>
        <p>{{ item.rating }}/5 · {{ item.text }}</p>
        <button class="market-button market-button--secondary" type="button" @click="remove(item.id)">Yorumu sil</button>
      </article>
    </section>

</template>
