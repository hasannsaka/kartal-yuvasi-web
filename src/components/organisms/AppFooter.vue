<script setup lang="ts">
import sampleBrands from '../../../server-api/data/brands.json' with { type: 'json' }
import type { RouteLocationRaw } from 'vue-router'
import { defineAsyncComponent, nextTick, ref } from 'vue'
import { informationLink } from '../../data/serviceNavigation'
import { siteName, studentProjectNotice } from '../../data/siteIdentity'
import { useBrandAutoscroll } from '../../composables/useBrandAutoscroll'
import { useHorizontalDrag } from '../../composables/useHorizontalDrag'

const brandsViewport = ref<HTMLElement | null>(null)
const brandScroll = useBrandAutoscroll(brandsViewport)
const brandDrag = useHorizontalDrag({ onMove: brandScroll.move })
const CookiePreferences = defineAsyncComponent(() => import('./CookiePreferences.vue'))
const OverlayPanel = defineAsyncComponent(() => import('../molecules/OverlayPanel.vue'))
const cookiesOpen = ref(false)
let cookieTrigger: HTMLElement | undefined

function openCookies(event: MouseEvent) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  cookieTrigger = event.currentTarget as HTMLElement
  cookiesOpen.value = true
}

async function closeCookies() {
  cookiesOpen.value = false
  await nextTick()
  cookieTrigger?.focus()
}

defineProps({
  checkout: {
    type: Boolean,
    default: false
  }
})

const footerLinks = [
  [
    'Satış Noktalarımız',
    'Hakkımızda',
    'Mesafeli Satış Sözleşmesi'
  ],
  [
    'İade Koşulları',
    'Korsan İhbar',
    'Cayma Hakkı'
  ],
  [
    'Franchise Başvuru Formu',
    'Yurt Dışına Kargo Hizmeti',
    'Sıkça Sorulan Sorular'
  ],
  [
    'İletişim',
    'Tüketici Hakları',
    'Çerez Ayarları'
  ]
]

const localLinks: Record<string, RouteLocationRaw> = {
  'Satış Noktalarımız': { name: 'stores' },
  'Sıkça Sorulan Sorular': informationLink('sikca-sorulan-sorular'),
  'Çerez Ayarları': informationLink('cerez-tercihleri'),
  'Hakkımızda': informationLink('hakkimizda'),
  'Mesafeli Satış Sözleşmesi': informationLink('mesafeli-satis-sozlesmesi'),
  'İade Koşulları': informationLink('iptal-ve-iade-kosullari'),
  'Korsan İhbar': informationLink('korsan-ihbar'),
  'Cayma Hakkı': informationLink('cayma-formu'),
  'Franchise Başvuru Formu': informationLink('franchise-basvuru-formu'),
  'Yurt Dışına Kargo Hizmeti': informationLink('yurt-disi-kargo-secenegi'),
  'Tüketici Hakları': informationLink('tuketici-haklari'),
  'İletişim': informationLink('iletisim')
}
</script>

<template>
  <footer class="app-footer">

    <div class="footer-background" :class="{ 'checkout-background': checkout }">

      <!-- Sepet sayfasına özel bölüm -->
      <div v-if="checkout" class="checkout-benefits">

        <div class="benefit">

          <svg viewBox="0 0 48 48">
            <rect x="4" y="11" width="40" height="27"/>
            <path d="M4 19H44"/>
          </svg>

          <strong>Taksit İmkanı</strong>

          <p>
            Anlaşmalı kredi kartlarına 3 taksit imkanı
          </p>

        </div>

        <div class="benefit">

          <svg viewBox="0 0 48 48">
            <rect x="9" y="20" width="30" height="25"/>
            <path d="M16 20V11a8 8 0 0 1 16 0v9"/>
            <path d="M24 29V36"/>
          </svg>

          <strong>Güvenli Alışveriş</strong>
          <p>Oturuma özel hesap bilgileri</p>

        </div>

        <div class="benefit">

          <svg viewBox="0 0 48 48">
            <circle cx="32" cy="24" r="14"/>
            <path d="m32 18 6 4-2 7h-8l-2-7zm0-8v8m14 4-8 0m3 12-5-5m-13 5 5-5m-10-7h8M3 16h12M1 24h12m-8 8h10"/>
          </svg>

          <strong>Kargo</strong>
          <p>7 iş günü içerisinde kargoya teslim</p>

        </div>

      </div>

      <!-- Otomatik kayan marka logoları -->
      <div
        v-if="!checkout"
        ref="brandsViewport"
        class="brands"
        role="region"
        aria-label="Katalog markaları"
        tabindex="0"
        v-on="brandDrag.listeners"
        @click.capture="brandDrag.stopDragClick"
        @mouseenter="brandScroll.pauseHover"
        @mouseleave="brandScroll.resumeHover"
        @touchstart.passive="brandScroll.pauseTouch"
        @touchend.passive="brandScroll.resumeTouch"
        @touchcancel.passive="brandScroll.resumeTouch"
      >

        <div class="brands-track">
          <!-- İki döngü sınırı geçilirken geniş ekranı doldurmak için dört grup gerekir. -->

          <div
            v-for="copy in 4"
            :key="copy"
            class="brands-group"
            :aria-hidden="copy !== 2 ? 'true' : undefined"
          >

            <RouterLink
              v-for="brand in sampleBrands"
              :key="brand.slug"
              :to="'/markalar/' + brand.slug"
              :tabindex="copy === 2 ? undefined : -1"
              class="brand-item"
              draggable="false"
            >
              <img :src="'/images/brands/' + brand.slug + '.svg'" :alt="brand.name" width="72" height="48" draggable="false">
            </RouterLink>

          </div>

        </div>

      </div>

      <div v-if="!checkout" class="stadium-content">
        <!-- Müşteri hizmetleri -->
        <div class="customer-service">

          <svg class="headset" viewBox="0 0 48 48" aria-hidden="true">
            <path d="M7 27v-5a17 17 0 0 1 34 0v5M9 34q2 8 13 9"/>
            <rect x="4" y="22" width="7" height="14" rx="3" fill="currentColor" stroke="none"/>
            <rect x="37" y="22" width="7" height="14" rx="3" fill="currentColor" stroke="none"/>
            <circle cx="23" cy="43" r="2.5" fill="currentColor" stroke="none"/>
          </svg>

          <h2>Müşteri Hizmetleri İletişim</h2>
          <p class="phone">0850 000 00 00</p>
          <small>Örnek hat · Hafta içi 09:00–18:00</small>

        </div>

        <!-- Sosyal medya -->
        <nav class="social-media" aria-label="Sosyal medya">

          <a
            aria-label="Facebook"
            href="https://www.facebook.com/BJKKartalYuvasi" target="_blank" rel="noopener"
          >
            <span class="facebook" aria-hidden="true">f</span>
          </a>

          <a
            aria-label="Instagram"
            href="https://www.instagram.com/KartalYuvasiBJK/" target="_blank" rel="noopener"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="2" y="2" width="20" height="20" rx="5"/>
              <circle cx="12" cy="12" r="4"/>
              <circle cx="17.5" cy="6.5" r="1" fill="black"/>
            </svg>
          </a>

          <a
            aria-label="X"
            href="https://twitter.com/BJKKartalYuvasi" target="_blank" rel="noopener"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 3h4l14 18h-4L3 3Zm17 0-7 8M3 21l7-8"/>
            </svg>
          </a>

          <a
            aria-label="YouTube"
            href="https://www.youtube.com/@Besiktas" target="_blank" rel="noopener"
          >
            <svg class="youtube" viewBox="0 0 28 24" aria-hidden="true">
              <rect
                x="1"
                y="3"
                width="26"
                height="18"
                rx="5"
                fill="black"
                stroke="none"
              />
              <path
                d="M11 7L19 12L11 17Z"
                fill="white"
                stroke="none"
              />
            </svg>
          </a>

        </nav>

        <!-- Alt bağlantılar -->
        <nav class="footer-links" aria-label="Alt bilgi bağlantıları">

          <div
            v-for="(column, index) in footerLinks"
            :key="index"
            class="link-column"
          >

            <RouterLink v-for="link in column" :key="link" :to="localLinks[link]" @click.capture="link === 'Çerez Ayarları' && openCookies($event)">{{ link }}</RouterLink>

          </div>

          <div class="app-downloads">

            <a
              class="download-button"
              aria-label="Referans mağazanın App Store uygulaması"
              href="https://apps.apple.com/au/app/kartal-yuvası/id6463869811" target="_blank" rel="noopener"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path fill="currentColor" d="M12 7c-2 0-3-1-5-1-3 0-5 3-5 6 0 4 3 9 5 9 2 0 3-1 5-1s3 1 4 1c2 0 4-3 5-6-5-2-5-6-1-8-3-2-5-1-8 0Zm0-1c0-3 2-5 5-5 0 3-2 5-5 5Z"/>
              </svg>
              <span><small>Download on the</small><strong>App Store</strong></span>
            </a>

            <a
              class="download-button"
              aria-label="Referans mağazanın Google Play uygulaması"
              href="https://play.google.com/store/apps/details?id=com.kartalyuvasiapp&amp;hl=tr" target="_blank" rel="noopener"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#62cced" d="M3 2v20l10-10Z"/>
                <path fill="#5ed083" d="m3 2 14 7-4 3Z"/>
                <path fill="#ffd173" d="m17 9 5 3-5 3-4-3Z"/>
                <path fill="#ff657b" d="m3 22 14-7-4-3Z"/>
              </svg>
              <span><small>GET IT ON</small><strong>Google Play</strong></span>
            </a>

          </div>

        </nav>
      </div>

      <!-- Üyelik şeridi -->
      <div v-if="!checkout" class="register-bar">

        <span>
          Yeni koleksiyonlardan haberdar olmak için üye ol.
        </span>

        <RouterLink :to="{ name: 'account', query: { sekme: 'uyelik' } }">
          Üye Ol
        </RouterLink>

      </div>

      <!-- Site amblemi -->
      <div v-if="!checkout" class="footer-brand">

        <RouterLink to="/" class="crest">

          <img
            src="/images/studio/mark.png"
            :alt="siteName"
          />

        </RouterLink>

        <strong>{{ siteName }}</strong>

        <nav class="footer-help-links" aria-label="Alt bilgi yardım bağlantıları">
          <RouterLink :to="informationLink('hakkimizda')">Kurumsal</RouterLink>
          <RouterLink :to="informationLink('sikca-sorulan-sorular')">Yardım</RouterLink>
          <RouterLink :to="informationLink('guvenlik')">Güvenlik</RouterLink>
          <RouterLink :to="informationLink('iptal-ve-iade-kosullari')">İade Koşulları</RouterLink>
          <RouterLink :to="informationLink('cerez-tercihleri')" @click.capture="openCookies">Çerez Tercihleri</RouterLink>
          <slot name="help-links" />
        </nav>

      </div>

      <!-- Telif -->
      <div class="copyright">

        <p>© {{ siteName }}</p>
        <p class="student-project-notice">{{ studentProjectNotice }}</p>
      </div>

      <!-- Hakkımızda -->
      <div v-if="!checkout" class="about">

        <h2>{{ siteName }}</h2>
        <p>Forma, spor giyim ve taraftar aksesuarları.</p>

      </div>

    </div>

    <OverlayPanel v-if="cookiesOpen" id="cookie-dialog" class="cookie-dialog" label="Çerez tercihleri" @close="closeCookies">
      <h2>İzin Tercihleri</h2>
      <CookiePreferences in-panel @navigate="closeCookies" />
    </OverlayPanel>
  </footer>
</template>

<style scoped>
.cookie-dialog { --panel-width: 504px; --panel-padding: 18px 16px; --panel-mobile-padding: 16px; }
.cookie-dialog h2 { margin: 0 44px 14px 0; font-size: 16px; }
.cookie-dialog :deep(.cookie-preferences) { padding: 0; border: 0; }
.cookie-dialog :deep(.cookie-actions) { grid-template-columns: 1fr; }
@media (max-width: 600px) {
  .cookie-dialog :deep(.store-dialog-panel) { display: flex; flex-direction: column; min-height: min(760px, calc(100dvh - 24px)); }
  .cookie-dialog :deep(.cookie-preferences) { display: flex; flex: 1; flex-direction: column; }
  .cookie-dialog :deep(.cookie-actions) { margin-top: auto; }
}
.app-footer {
  width: 100%;
  color: #111;
}

.app-footer button {
  font-family: inherit;
  cursor: pointer;
}

/* Üyelik şeridi */

.register-bar {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: var(--space-4);
  border-block-start: 1px solid #d4d4d4;
  padding: 24px 20px;
  font-size: var(--text-body);
}

.register-bar a {
  display: grid;
  place-items: center;
  text-align: center;
  background: var(--color-membership);
  color: white;
  border: none;
  width: 200px;
  min-height: var(--control-height);
  padding: 10px 12px;
  font-weight: 400;
}

.register-bar a:hover {
  background: #a9161e;
}

/* Stadyum arka planı */

.footer-background {
  background: var(--color-footer);
}

.stadium-content,
.checkout-background {
  background:
    linear-gradient(
      180deg,
      var(--color-footer) 0%,
      rgb(255 255 255 / 82%) 18%,
      rgb(255 255 255 / 76%) 55%,
      rgb(255 255 255 / 85%) 87%,
      var(--color-footer) 100%
    ),
    url('/images/campaigns/footer-stadium.webp') center / cover no-repeat var(--color-footer);
}

.checkout-background {
  border-top: 1px solid #dedede;
}

/* Marka slider */

.brands {
  --brand-gap: 16px;
  --brand-item-width: max(130px, calc(100vw / 18 - var(--brand-gap)));
  --brand-width: 72px;
  --brand-height: 48px;
  width: 100%;
  min-height: 126px;
  overflow: auto hidden;
  scrollbar-width: none;
  display: flex;
  align-items: center;
  background-color: var(--color-footer);
}

.brands::-webkit-scrollbar { display: none; }
@media (hover: hover) and (pointer: fine) { .brands { cursor: grab; } }
.brands.is-dragging { cursor: grabbing; user-select: none; }
.footer-help-links { display: flex; justify-content: center; flex-wrap: wrap; gap: 8px 16px; font-size: var(--text-nav); }
.footer-help-links a:hover { text-decoration: underline; }

.brands-track {
  display: flex;
  flex-shrink: 0;
  width: max-content;
}

.brands-group {
  display: flex;
  align-items: center;
  flex-shrink: 0;
  gap: var(--brand-gap);
  padding-inline-end: var(--brand-gap);
}

.brand-item {
  flex: 0 0 var(--brand-item-width);
  width: var(--brand-item-width);
  min-height: calc(var(--brand-height) + 16px);
  display: flex;
  justify-content: center;
  align-items: center;
}

.brand-item:focus-visible { outline-offset: -3px; }

.brand-item img {
  width: var(--brand-width);
  height: var(--brand-height);
  object-fit: contain;
  filter: grayscale(1);
  transition: filter var(--transition-fast);
}

.brand-item:is(:hover, :focus-visible) img { filter: none; }

@media (prefers-reduced-motion: reduce) {
  .brands-track { min-width: 100%; }
  .brands-group { flex-grow: 1; justify-content: space-around; }
  .brands-group[aria-hidden="true"] { display: none; }
  .brand-item img { transition: none; }
}

/* Müşteri hizmetleri */

.customer-service {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 25px 20px 0;
}

.headset {
  width: 38px;
  height: 38px;
  margin-bottom: 8px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.4;
  stroke-linecap: round;
}

.customer-service h2 {
  margin: 0;
  font-size: 16px;
  font-weight: 400;
}

.phone {
  margin: 3px 0;
  font-size: 32px;
  font-weight: var(--font-weight-bold);
  line-height: 1.1;
}

.customer-service small {
  font-size: 12px;
}

/* Sosyal medya */

.social-media {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 25px;
  margin: 32px 0 clamp(56px, 6.6vw, 104px);
}

.social-media a {
  display: grid;
  place-items: center;
  width: 50px;
  height: 50px;
  border-radius: 4px;
  transition: background var(--transition-fast);
}

.social-media a:hover { background: rgb(255 255 255 / 48%); }

.social-media svg {
  width: 30px;
  height: 30px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
}

.social-media .youtube { width: 32px; height: 28px; }

.facebook {
  font-family: Arial, sans-serif;
  font-size: 32px;
  font-weight: 700;
  line-height: 1;
}

/* Alt bağlantılar */

.footer-links {
  width: min(100% - 48px, 1240px);
  margin: auto;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr)) 110px;
  gap: 24px;
  padding: 0 12px 54px clamp(12px, 6vw, 92px);
}

@media (min-width: 1200px) {
  .footer-links {
    width: auto;
    margin-inline: 19% 12%;
    padding-inline: 0;
  }
}

.link-column {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
}

.link-column a {
  border: none;
  background: none;
  text-align: left;
  padding: 0;
  font-size: 15px;
  line-height: 1.35;
}

.link-column a:is(:hover, :focus-visible) {
  text-decoration: underline;
}

/* Uygulama indirme butonları */

.app-downloads {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
}

.download-button {
  display: flex;
  align-items: center;
  gap: 6px;
  width: 110px;
  min-height: 34px;
  padding: 3px 6px;
  border: 1px solid #555;
  border-radius: 4px;
  background: #111;
  color: #fff;
  line-height: 1.05;
}

.download-button:hover { background: #303030; }

.download-button svg {
  flex: none;
  width: 20px;
  height: 20px;
}

.download-button small {
  display: block;
  font-size: 8px;
}

.download-button strong {
  font-size: 13px;
  white-space: nowrap;
}

/* Site amblemi */

.footer-brand {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;
  padding: 20px;
  font-size: 14px;
}

.crest {
  display: block;
  width: 66px;
  height: 66px;
}

.crest img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

/* Telif bölümü */

.copyright {
  max-width: 1400px;
  margin: 30px auto 0;
  padding: 20px 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  font-size: 13px;
}

.student-project-notice {
  max-width: 68ch;
  line-height: 1.5;
}

.about {
  max-width: 1400px;
  margin: auto;
  padding: 32px 30px 40px;
  color: #444;
}

.about h2 {
  font-size: 25px;
  font-weight: normal;
}

.about p {
  line-height: 1.8;
  font-size: 14px;
}

/* Sepet sayfasına özel footer */

.checkout-benefits {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  max-width: 1100px;
  margin: auto;
  padding: 76px 20px 28px;
  gap: 30px;
}

.benefit {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 12px;
}

.benefit svg {
  width: 48px;
  height: 48px;
  fill: none;
  stroke: black;
  stroke-width: 2;
}

.benefit strong {
  font-size: 15px;
}

.benefit p {
  margin: 0;
  font-size: 13px;
}

/* Mobil uyumluluk */

@media (max-width: 900px) {
  .footer-links {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    padding-inline: 0;
  }

  .app-downloads {
    grid-column: 1 / -1;
    flex-direction: row;
    flex-wrap: wrap;
    align-items: flex-start;
  }

  .brands {
    --brand-item-width: 102px;
    --brand-gap: 12px;
    --brand-width: 66px;
    --brand-height: 44px;
    min-height: 104px;
  }
}

@media (max-width: 600px) {
  .register-bar {
    flex-direction: column;
    gap: 16px;
    padding: 20px;
    text-align: center;
  }

  .register-bar a {
    min-height: 36px;
    padding-block: 6px;
    max-width: 100%;
  }

  .footer-links {
    width: calc(100% - 32px);
    gap: 24px 16px;
    padding-bottom: 36px;
  }

  .link-column a {
    overflow-wrap: anywhere;
  }

  .footer-brand {
    text-align: center;
  }

  .checkout-benefits {
    grid-template-columns: 1fr;
    padding: 48px 16px 32px;
  }

  .copyright {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }

  .social-media {
    gap: clamp(12px, 5vw, 24px);
    margin: 24px 0 36px;
  }

  .link-column a {
    font-size: 14px;
  }

  .about {
    padding: 28px 16px;
  }
}
</style>
