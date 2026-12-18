import { useDemoStore } from '~/src/stores/demo'
import { useFavoritesStore } from '~/src/stores/favorites'
import { useAuthStore } from '~/src/stores/auth'
import { persistCart } from '~/src/stores/cart'

export default defineNuxtPlugin(() => {
  const favorites = useFavoritesStore()
  const auth = useAuthStore()
  const canWriteGuest = () => !auth.uid
  persistCart(usePinia(), canWriteGuest)
  favorites.$subscribe(() => { if (canWriteGuest()) favorites.saveGuest() }, { detached: true, flush: 'sync' })
  const demo = useDemoStore()
  onNuxtReady(() => { if (canWriteGuest()) favorites.restore(); demo.restorePreferences() })
})
