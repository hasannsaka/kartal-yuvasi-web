<script setup lang="ts">
import LoadingStatus from '../atoms/LoadingStatus.vue'
import FormError from '../atoms/FormError.vue'
import BaseButton from '../atoms/BaseButton.vue'
import BaseFieldLabel from '../atoms/BaseFieldLabel.vue'
import StatusMessage from '../atoms/StatusMessage.vue'
import { useAuthStore } from '../../stores/auth'
import { useFormValidation, validEmail } from '~/composables/useFormValidation'

const props = defineProps<{ mode: 'login' | 'register' | 'reset'; embedded?: boolean }>()
const emit = defineEmits<{ complete: [] }>()
const auth = useAuthStore()
const route = useRoute()
const { error, busy, submit } = useFormValidation()
const name = ref('')
const email = ref('')
const password = ref('')
const confirm = ref('')
const success = ref(false)
const title = computed(() => ({ login: 'Giriş yap', register: 'Üyelik oluştur', reset: 'Şifremi unuttum' })[props.mode])

async function send() {
  if (!validEmail(email.value)) { error.value = 'Geçerli bir e-posta adresi girin.'; return }
  if (props.mode !== 'reset' && password.value.length < 8) { error.value = 'Şifre en az 8 karakter olmalı.'; return }
  if (props.mode === 'register' && (name.value.trim().length < 2 || confirm.value !== password.value)) {
    error.value = 'Adınız en az 2 karakter olmalı ve şifreler eşleşmeli.'
    return
  }
  const done = await submit(async () => {
    const address = email.value.trim()
    if (props.mode === 'register') await auth.register(name.value.trim(), address, password.value)
    else if (props.mode === 'reset') await auth.resetPassword(address)
    else await auth.login(address, password.value)
  }, 'İşlem tamamlanamadı. Bilgilerinizi ve bağlantıyı kontrol edin.')
  if (!done) return
  if (props.mode === 'reset') { success.value = true; return }
  emit('complete')
  if (!props.embedded) {
    const next = route.query.next
    await navigateTo(typeof next === 'string' && /^\/(?:hesabim|c|urunler)\//.test(next) && !next.includes('\\') ? next : '/hesabim/profil')
  }
}
</script>

<template>
  <section>
    <h1 v-if="!embedded">{{ title }}</h1>
    <LoadingStatus v-if="!auth.ready" message="Oturum hazırlanıyor…" />
    <p v-else-if="!auth.available" role="status">Üyelik için Firebase yapılandırması veya yerel emülatör gerekir.</p>
    <form v-else-if="!success" class="market-form" novalidate @submit.prevent="send">
      <label v-if="mode === 'register'">Ad soyad<input v-model.trim="name" autocomplete="name" maxlength="80" required></label>
      <BaseFieldLabel label="E-posta"><input v-model.trim="email" type="email" autocomplete="email" maxlength="254" required></BaseFieldLabel>
      <label v-if="mode !== 'reset'">Şifre<input v-model="password" type="password" :autocomplete="mode === 'register' ? 'new-password' : 'current-password'" required></label>
      <label v-if="mode === 'register'">Şifre tekrar<input v-model="confirm" type="password" autocomplete="new-password" required></label>
      <FormError :message="error" />
      <BaseButton type="submit" class="market-button" :disabled="busy">{{ busy ? 'Bekleyin…' : title }}</BaseButton>
    </form>
    <StatusMessage v-else message="Hesap kayıtlıysa şifre sıfırlama bağlantısı gönderildi." />
    <nav class="market-stack auth-links" aria-label="Üyelik seçenekleri">
      <NuxtLink v-if="mode !== 'login'" to="/giris" class="market-link">Giriş</NuxtLink>
      <NuxtLink v-if="mode !== 'register'" to="/kayit" class="market-link">Kayıt</NuxtLink>
      <NuxtLink v-if="mode !== 'reset'" to="/sifremi-unuttum" class="market-link">Şifremi unuttum</NuxtLink>
    </nav>
  </section>
</template>

<style scoped>.auth-links { margin-block: 18px; }</style>
