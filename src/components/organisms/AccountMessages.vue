<script setup lang="ts">
import { ref } from 'vue'
import { useUserData } from '~/composables/useUserData'
import { useFormValidation } from '~/composables/useFormValidation'
import { useAuthStore } from '../../stores/auth'
import EmptyState from '../atoms/EmptyState.vue'
import type { SupportMessage } from '../../../types/commerce'

const auth = useAuthStore()
const { data: messages, loading, error: loadError, refresh } = useUserData(auth.messages, [] as SupportMessage[])
const { error, busy, submit } = useFormValidation()
const subject = ref('')
const body = ref('')
const opened = ref('')
const status = ref('')

async function send() {
  status.value = ''
  if (!subject.value || !body.value) { error.value = 'Konuyu ve mesajınızı yazın.'; return }
  const id = crypto.randomUUID()
  if (await submit(() => auth.sendMessage(id, subject.value, body.value), 'Mesaj kaydedilemedi. Yeniden deneyin.')) {
    subject.value = ''
    body.value = ''
    status.value = 'Mesajınız kaydedildi. Örnek yanıtı gelen kutunuzdan okuyabilirsiniz.'
    await refresh()
  }
}

async function toggle(message: SupportMessage) {
  if (opened.value === message.id) { opened.value = ''; return }
  opened.value = message.id
  if (!message.read && await submit(() => auth.markMessageRead(message.id), 'Mesajın okundu durumu kaydedilemedi.')) {
    messages.value = messages.value.map(item => item.id === message.id ? { ...item, read: true } : item)
  }
}
</script>

<template>
  <section class="market-panel">
    <h1>Mesajlarım</h1>
    <p>Örnek destek mesajı oluşturabilir ve gelen kutunuzda yanıtını okuyabilirsiniz.</p>
    <form class="market-form message-form" novalidate @submit.prevent="send">
      <label>Konu <input v-model.trim="subject" name="message-subject" required maxlength="100"></label>
      <label>Mesaj <textarea v-model.trim="body" name="message-body" required maxlength="1000" /></label>
      <button class="market-button" :disabled="busy || loading || Boolean(loadError)">Mesaj gönder</button>
    </form>
    <p v-if="status" role="status">{{ status }}</p>
    <p v-if="error" class="market-error" role="alert">{{ error }}</p>
    <h2>Gelen kutusu</h2>
    <p v-if="loading" role="status">Mesajlar yükleniyor…</p>
    <p v-else-if="loadError" role="alert">{{ loadError }} <button type="button" @click="refresh">Tekrar dene</button></p>
    <EmptyState v-else-if="!messages.length" message="Gelen kutunuz boş." />
    <ul v-else class="market-list support-messages">
      <li v-for="message in messages" :key="message.id">
        <button class="market-link" type="button" :disabled="busy" :aria-expanded="opened === message.id" @click="toggle(message)">
          {{ message.subject }} · {{ message.read ? 'Okundu' : 'Yeni yanıt' }}
        </button>
        <div v-if="opened === message.id">
          <h3>Mesajınız</h3>
          <p>{{ message.body }}</p>
          <h3>Otomatik örnek yanıt</h3>
          <p>Destek mesajınız demo hesabınıza kaydedildi.</p>
        </div>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.support-messages li { overflow-wrap: anywhere; }
.support-messages li p { white-space: pre-wrap; }
</style>
