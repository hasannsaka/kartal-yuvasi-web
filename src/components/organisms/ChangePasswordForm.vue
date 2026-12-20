<script setup lang="ts">
import { useAuthStore } from '../../stores/auth'

const auth = useAuthStore()
const current = ref('')
const next = ref('')
const confirmation = ref('')
const saved = ref(false)
const { error, busy, submit } = useFormValidation()

async function save() {
  saved.value = false
  if (next.value.length < 8 || next.value !== confirmation.value || next.value === current.value) {
    error.value = 'Mevcut şifrenden farklı, en az sekiz karakterli bir şifre gir ve aynı şekilde tekrar et.'
    return
  }
  const success = await submit(
    () => auth.changePassword(current.value, next.value),
    'Şifre değiştirilemedi. Mevcut şifreni ve bağlantını kontrol edip tekrar dene.',
  )
  if (success) {
    current.value = ''
    next.value = ''
    confirmation.value = ''
    saved.value = true
  }
}
</script>

<template>
  <form class="market-form market-panel" @submit.prevent="save">
    <label>Mevcut şifre<input v-model="current" name="current-password" type="password" autocomplete="current-password" required></label>
    <label>Yeni şifre<input v-model="next" name="new-password" type="password" autocomplete="new-password" minlength="8" required></label>
    <label>Yeni şifre tekrar<input v-model="confirmation" name="confirm-password" type="password" autocomplete="new-password" minlength="8" required></label>
    <p v-if="error" role="alert">{{ error }}</p>
    <p v-if="saved" role="status">Şifren güncellendi.</p>
    <button class="market-button" :disabled="busy" type="submit">Şifreyi güncelle</button>
  </form>
</template>
