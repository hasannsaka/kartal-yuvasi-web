import { catalogCategories } from './src/data/categories'
import { accountAndServiceRedirects } from './src/data/serviceNavigation'
import { siteTitle } from './src/data/siteIdentity'

const staticPages = ['/hakkimizda', '/sikca-sorulan-sorular', '/iletisim', '/gizlilik-politikasi', '/cerez-aydinlatma-metni', '/iptal-ve-iade-kosullari', '/uyelik-sozlesmesi', '/kullanim-kosullari', '/destek']
const categoryPages = catalogCategories.filter(category => !category.routeName)
  .flatMap(({ slug }) => ['/' + slug, '/' + slug + '/**'])
const serverPages = [
  '/', '/arama', '/urunler/**', '/markalar', '/markalar/**', '/kampanyalar',
  '/satis-noktalarimiz', '/hediye-karti', '/seremoni', '/seremoni/iletisim', '/siparis-takip', ...categoryPages,
]
const clientPages = ['/c/**', '/hesabim', '/hesabim/**', '/giris', '/kayit', '/sifremi-unuttum']

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  modules: ['@pinia/nuxt'],
  devtools: { enabled: false },
  css: ['~/src/assets/fonts/fira-sans.css', '~/src/assets/styles/tokens.css', '~/src/assets/styles/base.css', '~/src/assets/styles/market.css'],
  typescript: { strict: true },
  components: false,
  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: { htmlAttrs: { lang: 'tr' }, titleTemplate: '%s · ' + siteTitle }
  },
  routeRules: {
    ...Object.fromEntries(serverPages.map(path => [path, { ssr: true }])),
    ...Object.fromEntries(staticPages.map(path => [path, { prerender: true }])),
    ...Object.fromEntries(clientPages.map(path => [path, { ssr: false }])),
    ...Object.fromEntries(Object.entries(accountAndServiceRedirects).map(([path, to]) => [path, { redirect: { to, statusCode: 302 } }])),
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
      siteUrl: '',
      firebaseEmulators: false,
      firebaseApiKey: '',
      firebaseAuthDomain: '',
      firebaseProjectId: '',
      firebaseAppId: '',
    },
  },
})
