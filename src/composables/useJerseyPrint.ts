import { computed, ref } from 'vue'
import { jerseyPlayers } from '../data/jerseyVariants.js'

export function sanitizeJerseyNumber(value: string) {
  return value.replace(/[^0-9]/g, '').slice(0, 2)
}

export function useJerseyPrint(initialMode = 'player') {
  const mode = ref(initialMode)
  const player = ref('')
  const customName = ref('')
  const customNumber = ref('')

  const selectedPlayer = computed(() => jerseyPlayers.find(entry => entry.printName === player.value))
  const printName = computed(() => {
    if (mode.value === 'player') return selectedPlayer.value?.printName ?? ''
    if (mode.value === 'custom') return customName.value.trim().toLocaleUpperCase('tr-TR')
    return ''
  })
  const printNumber = computed(() => {
    if (mode.value === 'player') return selectedPlayer.value ? String(selectedPlayer.value.number) : ''
    if (mode.value === 'custom') return customNumber.value
    return ''
  })
  const hasPrint = computed(() => printName.value !== '' || printNumber.value !== '')
  const validationMessage = computed(() => {
    if (mode.value !== 'custom') return ''
    if (!printName.value) return 'Lütfen isim giriniz'
    if (!/^[0-9]{1,2}$/.test(customNumber.value)) return 'Lütfen geçerli bir forma numarası giriniz'
    return ''
  })

  return { mode, player, customName, customNumber, printName, printNumber, hasPrint, validationMessage }
}
