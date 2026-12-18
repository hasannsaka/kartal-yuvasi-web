export function validEmail(value: string) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) }

export function useFormValidation() {
  const error = ref('')
  const busy = ref(false)

  async function submit(operation: () => Promise<unknown>, fallback: string) {
    if (busy.value) return false
    error.value = ''
    busy.value = true
    try {
      await operation()
      return true
    } catch {
      error.value = fallback
      return false
    } finally {
      busy.value = false
    }
  }

  return { error, busy, submit }
}
