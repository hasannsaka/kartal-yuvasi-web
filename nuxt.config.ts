const staticPages = ['/hakkimizda', '/sikca-sorulan-sorular', '/iletisim', '/cerez-aydinlatma-metni', '/iptal-ve-iade-kosullari', '/uyelik-sozlesmesi', '/destek']
const serverPages = ['/', '/arama', '/urunler/**', '/erkek/**', '/kadin/**', '/cocuk/**', '/aksesuar/**', '/markalar/**', '/kampanyalar', '/satis-noktalarimiz', '/hediye-karti', '/seremoni']
const clientPages = ['/c/**', '/hesabim', '/hesabim/**', '/giris', '/kayit', '/sifremi-unuttum']

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  modules: ['@pinia/nuxt'],
  devtools: { enabled: false },
  css: ['~/src/assets/fonts/fira-sans.css', '~/src/assets/styles/tokens.css', '~/src/assets/styles/base.css', '~/src/assets/styles/market.css'],
  typescript: { strict: true },
  components: false,
  app: {
    head: { htmlAttrs: { lang: 'tr' }, title: 'Kartal Atölye' }
  },
  routeRules: {
    ...Object.fromEntries(serverPages.map(path => [path, { ssr: true }])),
    ...Object.fromEntries(staticPages.map(path => [path, { prerender: true }])),
    ...Object.fromEntries(clientPages.map(path => [path, { ssr: false }])),
  },
  hooks: {
    'nitro:init'(nitro) {
      if (nitro.options.static) nitro.hooks.hook('prerender:routes', routes => { routes.add('/') })
    },
  },
  nitro: { prerender: { crawlLinks: false, routes: staticPages } },
  runtimeConfig: {
    catalogUpstream: 'http://127.0.0.1:3001/api',
    public: {
      catalogApi: '',
      firebaseEmulators: false,
      firebaseApiKey: '',
      firebaseAuthDomain: '',
      firebaseProjectId: '',
      firebaseAppId: '',
    },
  },
})
