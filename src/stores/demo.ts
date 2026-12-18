import { defineStore } from 'pinia'

const preferenceKey = 'kartal-demo-cookie-preference'

function savedPreference() {
  try {
    return sessionStorage.getItem(preferenceKey) ?? ''
  } catch {
    return ''
  }
}

export const useDemoStore = defineStore('demo', {
  state: () => ({
    accountPreview: false,
    rememberDemoAccount: false,
    delivery: '',
    payment: '',
    hasCheckoutPreview: false,
    cookieDemoChoice: ''
  }),
  getters: {
    checkoutReady: state => Boolean(state.delivery && state.payment)
  },
  actions: {
    restorePreferences() { this.cookieDemoChoice = savedPreference() },
    saveCookieDemoChoice(choice: string) {
      this.cookieDemoChoice = choice
      try {
        sessionStorage.setItem(preferenceKey, choice)
      } catch {
        // The choice remains available in memory when session storage is disabled.
      }
    }
  }
})
