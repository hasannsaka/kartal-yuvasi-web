<script setup lang="ts">
import { ref } from 'vue'
import { informationLink } from '../../data/serviceNavigation'

defineProps<{ ceremony?: boolean }>()
const errors = ref<Record<string, string>>({})
const confirmed = ref(false)

function validate(event: SubmitEvent) {
  const form = event.currentTarget as HTMLFormElement
  const issues: Record<string, string> = {}
  let firstInvalid: HTMLElement | undefined

  for (const field of form.elements) {
    if (!(field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement)) continue
    const value = field.value.trim()
    let message = ''
    if (field.required && !value) message = 'Bu alanı doldurun.'
    else if (field.type === 'email' && !field.validity.valid) message = 'Geçerli bir e-posta adresi yazın.'
    else if (field.type === 'tel' && value && (!/^\+?[0-9 ()-]+$/.test(value) || !/^\d{10,15}$/.test(value.replace(/\D/g, '')))) {
      message = 'Geçerli bir telefon numarası yazın.'
    }
    else if ('minLength' in field && field.minLength > 0 && value.length < field.minLength) message = `En az ${field.minLength} karakter yazın.`
    if (message) {
      issues[field.name] = message
      firstInvalid ??= field
    }
  }

  errors.value = issues
  confirmed.value = !firstInvalid
  firstInvalid?.focus()
}

const identityFields = [
  { name: 'firstName', title: 'Ad', type: 'text', autocomplete: 'given-name' },
  { name: 'lastName', title: 'Soyad', type: 'text', autocomplete: 'family-name' },
  { name: 'email', title: 'E-posta', type: 'email', autocomplete: 'email' },
  { name: 'phone', title: 'Telefon', type: 'tel', autocomplete: 'tel' }
]
</script>

<template>
  <section class="contact-content" :class="{ 'is-ceremony': ceremony }" aria-label="İletişim bilgileri ve formu">
    <dl class="contact-details">
      <div v-for="(entry, index) in [
        { label: 'Telefon', value: '0850 000 00 00' },
        { label: 'Çalışma saatleri', value: 'Hafta içi 09.00–18.00' },
        { label: 'E-posta', value: ceremony ? 'seremoni@example.invalid' : 'magaza@example.invalid' }
      ]" :key="entry.label" class="contact-entry">
        <span v-if="ceremony" class="contact-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <g v-if="index === 0"><rect x="7" y="2.5" width="10" height="19" rx="2" /><path d="M11 18h2" /></g>
            <g v-else-if="index === 1"><circle cx="12" cy="12" r="9" /><path d="M12 7v5H8" /></g>
            <g v-else><rect x="2.5" y="5" width="19" height="14" rx="1" /><path d="m3 6 9 7 9-7" /></g>
          </svg>
        </span>
        <div><dt>{{ entry.label }}</dt><dd>{{ entry.value }}</dd></div>
      </div>
    </dl>
    <div class="contact-form">
      <h2 v-if="ceremony">İletişim Formu</h2>
      <p>Konuyu ve iletmek istediklerini aşağıya yazabilirsin. Gerçek kişisel bilgi kullanma. <RouterLink :to="informationLink('iletisim-formu-aydinlatma-metni')">Form ve gizlilik bilgileri</RouterLink></p>
      <form novalidate @submit.prevent="validate" @input="confirmed = false">
        <div class="contact-fields">
          <label v-for="field in identityFields" :key="field.name">
            {{ field.title }}
            <input :name="field.name" :type="field.type" :autocomplete="field.autocomplete"
              :required="field.name !== 'phone' || ceremony" maxlength="120"
              :aria-invalid="Boolean(errors[field.name])" :aria-describedby="errors[field.name] ? field.name + '-error' : undefined">
            <small v-if="errors[field.name]" :id="field.name + '-error'" class="field-error">{{ errors[field.name] }}</small>
          </label>
        </div>
        <template v-if="!ceremony">
          <label>Tercih edilen iletişim yolu
            <select name="channel"><option>E-posta</option><option>Telefon</option></select>
          </label>
          <label>İl
            <select required name="city" :aria-invalid="Boolean(errors.city)" aria-describedby="contact-city-error">
              <option value="">Seçiniz</option><option>İstanbul</option><option>Ankara</option><option>İzmir</option><option>Yalova</option><option>Diğer</option>
            </select>
            <small v-if="errors.city" id="contact-city-error" class="field-error">{{ errors.city }}</small>
          </label>
          <label>Adres<input name="address" maxlength="200"></label>
          <label>Talep türü
            <select required name="topic" :aria-invalid="Boolean(errors.topic)" aria-describedby="contact-topic-error">
              <option value="">Seçiniz</option><option>Ürün ve beden</option><option>Sipariş ve teslimat</option><option>İade ve değişim</option><option>Diğer</option>
            </select>
            <small v-if="errors.topic" id="contact-topic-error" class="field-error">{{ errors.topic }}</small>
          </label>
          <label>Başlık<input name="subject" required maxlength="100" :aria-invalid="Boolean(errors.subject)" aria-describedby="contact-subject-error">
            <small v-if="errors.subject" id="contact-subject-error" class="field-error">{{ errors.subject }}</small>
          </label>
        </template>
        <label>Mesaj
          <textarea name="message" required minlength="10" maxlength="1500" rows="5" :aria-invalid="Boolean(errors.message)" aria-describedby="contact-message-error" />
          <small v-if="errors.message" id="contact-message-error" class="field-error">{{ errors.message }}</small>
        </label>
        <button type="submit" class="market-button">Mesajı kontrol et</button>
        <p v-if="confirmed" role="status">Form hazır. Mesaj gönderilmedi.</p>
      </form>
    </div>
  </section>
</template>

<style scoped>
.contact-details { display: grid; align-content: start; gap: 20px; margin: 0 0 14px; }
.contact-entry { min-width: 0; }
.contact-entry dt, .contact-entry dd { display: inline; margin: 0; }
.contact-entry dt { margin-inline-end: 5px; font-weight: 600; }
.contact-entry dt::after { content: ':'; }
.contact-form p { margin: 0 0 20px; line-height: 1.55; }
.contact-form p a { text-decoration: underline; text-underline-offset: 2px; }
.contact-form form, .contact-fields { display: grid; gap: 16px; }
.contact-form label { display: grid; gap: 6px; max-width: 384px; }
.contact-form :is(input, select, textarea) { min-width: 0; width: 100%; min-height: 44px; padding: 8px 10px; border: 1px solid #bdbdbd; background: white; }
.contact-form textarea { resize: vertical; }
.contact-form button { justify-self: start; }
.field-error { color: #a00015; }
.is-ceremony { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(32px, 7vw, 120px); }
.is-ceremony .contact-details { gap: 40px; }
.is-ceremony .contact-entry { display: flex; align-items: center; gap: 24px; }
.is-ceremony .contact-entry :is(dt, dd) { display: block; }
.is-ceremony .contact-entry dt { font-size: clamp(20px, 2.1vw, 29px); margin: 0 0 9px; }
.is-ceremony .contact-entry dt::after { content: none; }
.is-ceremony .contact-entry dd { color: #50545a; overflow-wrap: anywhere; }
.contact-icon { display: grid; place-items: center; width: clamp(55px, 6.4vw, 92px); aspect-ratio: 1; flex: none; border-radius: 50%; background: #ececec; color: #b51d29; }
.contact-icon svg { width: 34px; height: 34px; }
.is-ceremony h2 { font-size: clamp(23px, 2.2vw, 32px); margin: 0 0 14px; }
.is-ceremony .contact-fields { grid-template-columns: repeat(2, minmax(0,1fr)); }
.is-ceremony .contact-fields label:nth-child(n+3) { grid-column: 1 / -1; }
.is-ceremony .contact-form label { max-width: none; }
.is-ceremony .contact-form :is(input, textarea) { border: 0; border-bottom: 1px solid #999; border-radius: 0; background: transparent; }
@media (max-width: 768px) {
  .is-ceremony { grid-template-columns: 1fr; }
  .is-ceremony .contact-details { gap: 20px; margin: 0; }
}
</style>
