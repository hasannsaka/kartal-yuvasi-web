<script setup lang="ts">
import { ref } from 'vue'
import ServiceSelect from '../molecules/ServiceSelect.vue'

const examples = [{ id: 'demo', name: 'taraftar@example.invalid' }]
const account = ref('demo')
const previewed = ref(false)
</script>

<template>
  <form class="request-preview account-recovery-form" aria-labelledby="recovery-title" @submit.prevent="previewed = true">
    <h1 id="recovery-title">Şifremi Unuttum</h1>
    <p class="recovery-note">Eğitim demosu · Hazır örnek hesap</p>
    <ServiceSelect v-model="account" label="Örnek e-posta" :options="examples" required />
    <button type="submit">Önizle</button>
    <p v-if="previewed" role="status">Örnek erişim adımı hazır. E-posta gönderilmedi.</p>
  </form>
</template>

<style scoped>
.account-recovery-form { display: grid; gap: 20px; width: min(100%, 400px); margin: 0 auto; padding: 32px 40px 40px; background: #f1f1f1; color: #171717; }
h1 { margin: 0; font-size: 18px; }
.recovery-note { margin: -12px 0 0; color: #555; font-size: 13px; }
.account-recovery-form :deep(.service-select), .account-recovery-form button { width: 100%; }
.account-recovery-form :deep(.service-select > span) { font-size: 16px; font-weight: 400; }
button { min-height: 45px; border: 0; background: var(--color-action); color: white; font-size: 16px; font-weight: 600; }
[role="status"] { margin: 0; }
@media (max-width: 600px) { .account-recovery-form { padding-inline: 16px; } }
</style>
