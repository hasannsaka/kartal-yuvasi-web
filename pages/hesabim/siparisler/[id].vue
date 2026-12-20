<script setup lang="ts">
import { useAuthStore } from '~/src/stores/auth'
import { formatPrice } from '~/src/data/money'
import GiftDeliveryDetails from '~/src/components/molecules/GiftDeliveryDetails.vue'
import type { Order } from '~/types/commerce'
definePageMeta({ layout: 'account', middleware: 'auth' })
useSeoMeta({ title: 'Sipariş detayı', robots: 'noindex' })
const route = useRoute()
const auth = useAuthStore()
const { data: order, loading, error, refresh } = useUserData(() => auth.order(String(route.params.id)), undefined as Order | undefined)
watch(() => route.params.id, () => { void refresh() })
</script>

<template>

    <section>
      <h1>Sipariş detayı</h1>
      <p v-if="loading" role="status">Sipariş yükleniyor…</p>
      <p v-else-if="error" role="alert">{{ error }} <button type="button" @click="refresh">Tekrar dene</button></p>
      <p v-else-if="!order">Sipariş bulunamadı.</p>
      <article v-else class="market-panel">
        <h2>Onaylandı</h2>
        <p>{{ order.id }}</p>
        <p v-if="order.address">{{ order.address.line }} · {{ order.address.district }} / {{ order.address.city }}</p>
        <p>{{ order.shipping === 'digital' ? 'Dijital teslimat' : order.shipping === 'express' ? 'Hızlı kargo' : 'Standart kargo' }}</p>
        <ul class="market-list">
          <li v-for="item in order.items" :key="item.id">
            {{ item.name }} × {{ item.quantity }}
            <GiftDeliveryDetails v-if="item.giftDelivery" :delivery="item.giftDelivery" />
          </li>
        </ul>
        <p v-if="order.coupon">Kupon {{ order.coupon.code }} · −{{ formatPrice(order.coupon.discount) }}</p>
        <strong>{{ formatPrice(order.total) }}</strong>
      </article>
    </section>

</template>
