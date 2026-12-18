import { useAuthStore } from '~/src/stores/auth'

export default defineNuxtRouteMiddleware(async to => {
  if (import.meta.server) return
  const auth = useAuthStore()
  await auth.whenReady()
  if (!auth.uid) return navigateTo({ path: '/giris', query: { next: to.fullPath } })
})
