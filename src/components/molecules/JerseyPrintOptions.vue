<script setup lang="ts">
import { jerseyPlayers } from '../../data/jerseyVariants'
import { sanitizeJerseyNumber } from '../../composables/useJerseyPrint'
import JerseyDropdown from './JerseyDropdown.vue'

const playerOptions = [
  { value: '', label: 'Futbolcu Seçiniz' },
  ...jerseyPlayers.map(entry => ({ ...entry, label: entry.name, value: entry.printName }))
]

defineProps({ detail: Boolean })

const mode = defineModel('mode', { type: String, required: true })
const player = defineModel('player', { type: String, required: true })
const customName = defineModel('customName', { type: String, required: true })
const customNumber = defineModel('customNumber', { type: String, required: true })

function updateNumber(event: Event) {
  const input = event.target as HTMLInputElement
  const value = sanitizeJerseyNumber(input.value)
  customNumber.value = value
  input.value = value
}
</script>

<template>
  <div class="jersey-print-options">
    <div class="custom-tabs">

      <button
        type="button"
        :class="{ active: mode === 'player' }"
        :aria-pressed="mode === 'player'"
        @click="mode = 'player'"
      >
        FUTBOLCU
      </button>

      <button
        type="button"
        :class="{ active: mode === 'custom' }"
        :aria-pressed="mode === 'custom'"
        @click="mode = 'custom'"
      >
        İSİM VE NUMARA
      </button>

      <button
        v-if="!detail"
        type="button"
        :class="{ active: mode === 'plain' }"
        :aria-pressed="mode === 'plain'"
        @click="mode = 'plain'"
      >
        NUMARASIZ
      </button>

    </div>

    <JerseyDropdown v-if="mode === 'player'" v-model="player" label="Futbolcu" :options="playerOptions" />

    <div v-if="mode === 'custom'" class="custom-inputs">

      <input
        v-model.trim="customName"
        placeholder="İsim Giriniz"
        maxlength="15"
        aria-label="Forma ismi"
      />

      <input
        :value="customNumber"
        @input="updateNumber"
        type="text"
        inputmode="numeric"
        maxlength="2"
        placeholder="Numara"
        aria-label="Forma numarası"
      />

    </div>
  </div>
</template>

<style scoped>
.jersey-print-options {
  display: contents;
}

input {
  width: 100%;
  min-height: var(--control-height);
  padding: 0 12px;
  background: white;
  border: 1px solid #cccccc;
  font-family: inherit;
  box-sizing: border-box;
  min-width: 0;
}

.custom-tabs {
  display: flex;
  justify-content: space-between;
  gap: 10px;
}

.custom-tabs button {
  background: transparent;
  border: none;
  border-bottom: 4px solid transparent;
  min-height: 45px;
  padding: 8px 4px;
  font-weight: bold;
  font-size: 14px;
  line-height: var(--line-nav);
  cursor: pointer;
}

.custom-tabs .active {
  color: #d71920;
  border-bottom-color: black;
}

.custom-inputs {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, .72fr);
  gap: 10px;
}


@media (max-width: 800px) {
  .custom-tabs button {
    font-size: 11px;
  }
}
</style>
