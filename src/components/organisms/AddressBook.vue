<script setup lang="ts">
import BaseTextarea from '../atoms/BaseTextarea.vue'
import EmptyState from '../atoms/EmptyState.vue'
import { useAuthStore } from '../../stores/auth'
import { useUserData } from '~/composables/useUserData'
import { useFormValidation } from '~/composables/useFormValidation'
import type { Address } from '~/types/commerce'

const auth = useAuthStore()
const { data: addresses, loading, error: loadError, refresh } = useUserData(() => auth.addresses(), [] as Address[])
const { error, busy, submit } = useFormValidation()
const modal = ref<HTMLDialogElement>()
const empty = () => ({ id: '', label: '', name: '', city: '', district: '', line: '', postalCode: '' })
const draft = ref<Address>(empty())

function open(address?: Address) {
  error.value = ''
  draft.value = address ? { ...address } : empty()
  draft.value.name ||= auth.profile?.name ?? ''
  modal.value?.showModal()
}

async function save() {
  const address = draft.value
  if (![address.label, address.name, address.city, address.district, address.line].every(value => value.trim().length >= 2)
    || !/^\d{5}$/.test(address.postalCode)) {
    error.value = 'Tüm alanları doldurun ve beş haneli posta kodu girin.'
    return
  }
  if (await submit(() => auth.saveAddress({ ...address, id: address.id || crypto.randomUUID() }), 'Adres kaydedilemedi.')) {
    modal.value?.close()
    await refresh()
  }
}
async function remove(id: string) {
  if (await submit(() => auth.removeAddress(id), 'Adres silinemedi.')) await refresh()
}
</script>

<template>
  <section>
    <h1>Adreslerim</h1>
    <button type="button" class="market-button" @click="open()">Adres ekle</button>
    <p v-if="loading" role="status">Adresler yükleniyor…</p>
    <p v-else-if="loadError" role="alert">{{ loadError }} <button type="button" @click="refresh">Tekrar dene</button></p>
    <EmptyState v-else-if="!addresses.length" message="Henüz adres eklemediniz." />
    <p v-if="error && !modal?.open" role="alert">{{ error }}</p>
    <article v-for="item in loading || loadError ? [] : addresses" :key="item.id" class="market-panel">
      <h2>{{ item.label }}</h2>
      <p>{{ item.name }} · {{ item.line }} · {{ item.district }} / {{ item.city }} {{ item.postalCode }}</p>
      <div class="market-stack">
        <button type="button" class="market-button market-button--secondary" @click="open(item)">Düzenle</button>
        <button type="button" class="market-button market-button--secondary" :disabled="busy" @click="remove(item.id)">Sil</button>
      </div>
    </article>
    <dialog ref="modal" class="market-dialog" aria-labelledby="address-title">
      <h2 id="address-title">{{ draft.id ? 'Adresi düzenle' : 'Adres ekle' }}</h2>
      <form class="market-form" novalidate @submit.prevent="save">
        <label>Adres başlığı<input v-model.trim="draft.label" maxlength="40" required></label>
        <label>Alıcı<input v-model.trim="draft.name" maxlength="80" required></label>
        <label>İl<input v-model.trim="draft.city" maxlength="60" required></label>
        <label>İlçe<input v-model.trim="draft.district" maxlength="60" required></label>
        <label>Açık adres<BaseTextarea v-model.trim="draft.line" maxlength="300" required /></label>
        <label>Posta kodu<input v-model.trim="draft.postalCode" maxlength="5" inputmode="numeric" required></label>
        <p v-if="error" role="alert" class="market-error">{{ error }}</p>
        <div class="market-stack">
          <button class="market-button" :disabled="busy">Kaydet</button>
          <button type="button" class="market-button market-button--secondary" @click="modal?.close()">Vazgeç</button>
        </div>
      </form>
    </dialog>
  </section>
</template>
