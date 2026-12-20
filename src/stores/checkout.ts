import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { Address, Order } from '../../types/commerce'

export const useCheckoutStore = defineStore('checkout', () => {
  const address = ref<Address>({ id: 'checkout', label: 'Teslimat', name: '', city: '', district: '', line: '', postalCode: '' })
  const shipping = ref<'standard' | 'express'>('standard')
  const payment = ref('')
  const order = ref<Order>()
  const validAddress = computed(() =>
    [address.value.name, address.value.city, address.value.district, address.value.line].every(text => text.trim().length >= 2)
    && /^\d{5}$/.test(address.value.postalCode))
  const shippingPrice = computed(() => shipping.value === 'express' ? 79 : 0)
  return { address, shipping, payment, order, validAddress, shippingPrice }
})
