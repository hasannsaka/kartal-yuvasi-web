<script setup lang="ts">
import { computed, ref } from 'vue'
import { useUserData } from '~/composables/useUserData'
import { useFormValidation } from '~/composables/useFormValidation'
import { useAuthStore } from '../../stores/auth'
import EmptyState from '../atoms/EmptyState.vue'
import type { Order, ReturnRequest } from '../../../types/commerce'

const auth = useAuthStore()
const { data, loading, error: loadError, refresh } = useUserData<{ orders: Order[]; requests: ReturnRequest[] } | null>(async () => {
  const [orders, requests] = await Promise.all([auth.orders(), auth.returnRequests()])
  return { orders, requests }
}, null)
const { error, busy, submit } = useFormValidation()
const orderId = ref('')
const reason = ref('')
const status = ref('')
const eligible = computed<Order[]>(() => data.value?.orders.filter(order =>
  order.items.some(item => !item.giftCard) && !data.value?.requests.some(request => request.id === order.id)
) ?? [])

async function request() {
  status.value = ''
  if (!eligible.value.some(order => order.id === orderId.value) || !reason.value) {
    error.value = 'Bir sipariş seçin ve iade nedenini yazın.'
    return
  }
  if (await submit(() => auth.requestReturn(orderId.value, reason.value), 'İade talebi oluşturulamadı. Yeniden deneyin.')) {
    orderId.value = ''
    reason.value = ''
    status.value = 'Örnek iade talebiniz alındı.'
    await refresh()
  }
}

async function cancel(id: string) {
  status.value = ''
  if (await submit(() => auth.cancelReturn(id), 'İade talebi iptal edilemedi. Yeniden deneyin.')) {
    status.value = 'İade talebiniz iptal edildi.'
    await refresh()
  }
}
</script>

<template>
  <section class="market-panel">
    <h1>İadelerim</h1>
    <p>Ürün içeren siparişler için örnek iade talebi oluşturabilirsiniz.</p>
    <p v-if="status" role="status">{{ status }}</p>
    <p v-if="error" class="market-error" role="alert">{{ error }}</p>
    <p v-if="loading" role="status">İade talepleri yükleniyor…</p>
    <p v-else-if="loadError" role="alert">{{ loadError }} <button type="button" @click="refresh">Tekrar dene</button></p>
    <template v-else>
      <form v-if="eligible.length" class="market-form return-form" novalidate @submit.prevent="request">
        <label>Sipariş
          <select v-model="orderId" required name="return-order">
            <option value="">Sipariş seçin</option>
            <option v-for="order in eligible" :key="order.id" :value="order.id">
              {{ order.id }} · {{ order.items.find(item => !item.giftCard)?.name }}
            </option>
          </select>
        </label>
        <label>İade nedeni
          <textarea v-model.trim="reason" required maxlength="600" name="return-reason" />
        </label>
        <button class="market-button" :disabled="busy">İade talebi oluştur</button>
      </form>
      <p v-else>İade talebi oluşturabileceğiniz sipariş bulunmuyor.</p>

      <h2>İade talepleri</h2>
      <EmptyState v-if="!data?.requests.length" message="Kayıtlı iade talebi yok." />
      <ul v-else class="market-list return-requests">
        <li v-for="item in data.requests" :key="item.id">
          <NuxtLink class="market-link" :to="'/hesabim/siparisler/' + item.id">{{ item.id }}</NuxtLink>
          <p>{{ item.reason }}</p>
          <p>{{ item.status === 'requested' ? 'Talep alındı' : 'İptal edildi' }}</p>
          <button v-if="item.status === 'requested'" class="market-button" type="button" :disabled="busy" @click="cancel(item.id)">
            Talebi iptal et
          </button>
        </li>
      </ul>
    </template>
  </section>
</template>
