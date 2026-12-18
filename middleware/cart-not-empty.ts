import { useCheckoutStore } from '~/src/stores/checkout'
import { useCartStore } from '~/src/stores/cart'
import { useAuthStore } from '~/src/stores/auth'

export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return
  const auth = useAuthStore()
  const cart = useCartStore()
  if (to.name === 'checkout-summary' && useCheckoutStore().order) return
  await auth.whenReady()
  if (!cart.totalQuantity && (auth.uid || !cart.readGuestItems().length)) return navigateTo('/c/cart-summary')
})
