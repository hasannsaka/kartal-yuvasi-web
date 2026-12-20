import { onMounted, onScopeDispose, ref, shallowRef, watch } from 'vue'
import { useAuthStore } from '~/src/stores/auth'

export function useUserData<T>(loader: () => Promise<T>, initial: T) {
  const auth = useAuthStore()
  const data = shallowRef<T>(initial)
  const loading = ref(true)
  const error = ref('')
  let revision = 0
  async function refresh() {
    const version = ++revision
    error.value = ''
    if (!auth.ready) { loading.value = true; return }
    if (!auth.available) {
      error.value = 'Bu oturumda kullanıcı verilerine ulaşılamıyor.'
      loading.value = false
      return
    }
    loading.value = true
    try {
      const value = await loader()
      if (revision === version) data.value = value
    } catch {
      if (revision === version) error.value = 'Veriler yüklenemedi. Yeniden deneyin.'
    } finally {
      if (revision === version) loading.value = false
    }
  }
  onMounted(() => watch(() => [auth.ready, auth.uid], () => {
    data.value = initial
    void refresh()
  }, { immediate: true }))
  onScopeDispose(() => { revision++ })
  return { data, loading, error, refresh }
}
