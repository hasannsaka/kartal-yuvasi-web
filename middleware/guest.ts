import { useAuthStore } from '~/src/stores/auth'

export default defineNuxtRouteMiddleware(async () => {
  if (import.meta.server) return
  const auth = useAuthStore()
  await auth.whenReady()
  if (auth.uid) return navigateTo('/hesabim/profil')
})
