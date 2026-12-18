import { defineStore } from 'pinia'

const storageKey = 'kartal-yuvasi:favorites:v1'

function initialCodes(): string[] {
  try {
    const codes = JSON.parse(localStorage.getItem(storageKey) ?? '[]')
    return Array.isArray(codes) ? codes.filter(code => typeof code === 'string') : []
  } catch {
    return []
  }
}

export const useFavoritesStore = defineStore('favorites', {
  state: () => ({ codes: [] as string[] }),
  actions: {
    restore() { this.codes = initialCodes() },
    readGuestFavorites: initialCodes,
    clearGuest() {
      try { localStorage.removeItem(storageKey) } catch { /* Storage may be unavailable. */ }
    },
    saveGuest() {
      try { localStorage.setItem(storageKey, JSON.stringify(this.codes)) } catch { /* Storage may be unavailable. */ }
    },
    toggle(code: string) {
      this.codes = this.codes.includes(code) ? this.codes.filter(value => value !== code) : [...this.codes, code].slice(-300)
    }
  }
})
