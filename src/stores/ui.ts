import { defineStore } from 'pinia'

export const useUiStore = defineStore('ui', () => {
  const toast = ref('')
  let timer: ReturnType<typeof setTimeout> | undefined
  function announce(message: string) {
    clearTimeout(timer)
    toast.value = message
    timer = setTimeout(() => { toast.value = '' }, 4200)
  }
  return { toast, announce }
})
