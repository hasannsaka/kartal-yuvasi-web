<script setup lang="ts">
import { useAuthStore } from '~/src/stores/auth'
import { formatPrice } from '~/src/data/money'
import type { Order } from '~/types/commerce'
definePageMeta({ layout: 'account', middleware: 'auth' })
useSeoMeta({ title: 'Siparişlerim', robots: 'noindex' })
const auth = useAuthStore()
const { data: orders, loading, error, refresh } = useUserData(() => auth.orders(), [] as Order[])
</script>

<template>

    <section>
      <h1>Siparişlerim</h1>
      <p v-if="loading" role="status">Siparişler yükleniyor…</p>
      <p v-else-if="error" role="alert">{{ error }} <button type="button" @click="refresh">Tekrar dene</button></p>
      <p v-else-if="!orders.length">Henüz siparişiniz yok.</p>
      <article v-for="order in orders" :key="order.id" class="market-panel">
        <strong>{{ new Date(order.createdAt).toLocaleDateString('tr-TR') }} · {{ formatPrice(order.total) }}</strong>
        <p>Onaylandı · {{ order.items.length }} satır</p>
        <NuxtLink class="market-link" :to="'/hesabim/siparisler/' + order.id">Sipariş detayı</NuxtLink>
      </article>
    </section>

</template>
