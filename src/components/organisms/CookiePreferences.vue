<script setup lang="ts">
import { ref } from 'vue'
import { informationLink } from '../../data/serviceNavigation'
import { useDemoStore } from '../../stores/demo'

defineProps({ inPanel: Boolean })
const emit = defineEmits(['navigate'])
const categories = [
  { id: 'necessary', label: 'Zorunlu', text: 'Sepet ve favoriler bu tarayıcıda saklanır.' },
  { id: 'functional', label: 'İşlevsel', text: 'Bu satır bir tercih anahtarını örnekler.' },
  { id: 'marketing', label: 'Pazarlama', text: 'Reklam hizmeti etkinleştirilmez.' },
  { id: 'analytics', label: 'Analitik', text: 'Ziyaret verileri ölçülmez veya iletilmez.' }
]
const demo = useDemoStore()
const optional = categories.slice(1).map(category => category.id)
const previous = demo.cookieDemoChoice === 'sample' ? 'functional' : demo.cookieDemoChoice
const selected = ref(optional.filter(id => previous.split(',').includes(id)))
const saved = ref(false)

function save(choices = selected.value) {
  selected.value = choices
  demo.saveCookieDemoChoice(choices.join(',') || 'base')
  saved.value = true
}
</script>

<template>
  <section class="cookie-preferences" aria-label="Örnek çerez tercihleri">
    <nav aria-label="Çerez bilgileri">
      <span aria-current="page">Çerez Ayarları</span>
      <RouterLink :to="informationLink('cerez-aydinlatma-metni')" @click="inPanel && emit('navigate')">Çerez Aydınlatma Metni</RouterLink>
    </nav>
    <p>Bu eğitim demosundaki seçimler yalnızca açık sekmede saklanır.</p>
    <ul>
      <li v-for="category in categories" :key="category.id" class="cookie-category">
        <details>
          <summary>{{ category.label }} Çerezler</summary>
          <p>{{ category.text }}</p>
        </details>
        <span v-if="category.id === 'necessary'" class="essential">Her zaman etkin</span>
        <input v-else v-model="selected" type="checkbox" role="switch" :value="category.id" :aria-label="category.label + ' çerez tercihi'" @change="saved = false" />
      </li>
    </ul>
    <div class="cookie-actions">
      <button type="button" @click="save([])">Hepsini Reddet</button>
      <button type="button" @click="save()">Tercihlerimi Kaydet</button>
      <button type="button" @click="save(optional)">Hepsini Kabul Et</button>
    </div>
    <p v-if="saved" role="status">Örnek tercihler kaydedildi.</p>
  </section>
</template>

<style scoped>
.cookie-preferences { max-width: 520px; padding: clamp(12px, 3vw, 20px); border: 1px solid var(--color-border); }
nav { display: flex; flex-wrap: wrap; background: var(--color-surface); }
nav > * { display: grid; flex: 1 1 auto; place-content: center; min-height: 46px; padding: 8px; text-align: center; }
nav span { border-bottom: 2px solid var(--color-action); font-weight: 600; }
ul { margin: 16px 0 24px; padding: 0; list-style: none; }
.cookie-category { display: flex; align-items: flex-start; gap: 8px; min-height: 48px; padding: 0 10px; border-bottom: 1px solid var(--color-border); background: var(--color-surface); }
details { flex: 1; min-width: 0; }
details p { margin-top: 0; }
summary { align-content: center; min-height: 48px; cursor: pointer; font-weight: 600; }
.essential { margin-block: 15px; font-size: 12px; text-align: end; }
input { appearance: none; position: relative; flex: none; width: 42px; height: 24px; margin: 12px 0; border-radius: 16px; background: #cccdd3; cursor: pointer; }
input::after { content: ''; position: absolute; inset: 3px auto 3px 3px; width: 18px; border-radius: 50%; background: white; }
input:checked { background: var(--color-action); }
input:checked::after { inset-inline: auto 3px; }
input:focus-visible { outline: 2px solid var(--color-action); outline-offset: 2px; }
.cookie-actions { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
.cookie-actions button { min-height: 44px; padding: 5px; border: 0; border-radius: 6px; background: var(--color-action); color: white; font-size: 13px; font-weight: 600; }
@media (max-width: 600px) { .cookie-actions { grid-template-columns: 1fr; } }
</style>
