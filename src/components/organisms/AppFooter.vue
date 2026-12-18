<script setup lang="ts">
import sampleBrands from '../../../server-api/data/brands.json' with { type: 'json' }
import type { RouteLocationRaw } from 'vue-router'
import { defineAsyncComponent, nextTick, ref } from 'vue'
import { informationLink } from '../../data/serviceNavigation'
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

const brands = sampleBrands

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

    <!-- Üyelik şeridi -->
    <div v-if="!checkout" class="register-bar">

      <span>
        Üye ol, yeni sezonu ve koleksiyonlarımızı sen keşfet!
      </span>

      <RouterLink :to="{ name: 'account', query: { sekme: 'uyelik' } }">
        Üye Ol
      </RouterLink>

    </div>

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
          <p>256 bit SSL ile koruma</p>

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
        aria-label="Lisanslı markalar"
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

          <div
            v-for="copy in 3"
            :key="copy"
            class="brands-group"
            :aria-hidden="copy !== 2 ? 'true' : undefined"
          >

            <div
              v-for="brand in brands"
              :key="brand.name"
              class="brand-item"
            >

              <span class="brand-name">{{ brand.name }}</span>

            </div>

          </div>

        </div>

      </div>

      <!-- Müşteri hizmetleri -->
      <div v-if="!checkout" class="customer-service">

        <svg class="headset" viewBox="0 0 48 48">
          <path d="M7 27V22a17 17 0 0 1 34 0v5"/>
          <rect x="5" y="23" width="7" height="13" rx="3"/>
          <rect x="36" y="23" width="7" height="13" rx="3"/>
          <path d="M10 36Q12 44 25 44"/>
        </svg>

        <p>Müşteri Hizmetleri İletişim</p>

        <a class="phone" href="tel:+908503991903">
          0850 399 1903
        </a>

        <small>
          Çalışma saatleri: Hafta içi 09:00-18:00
        </small>

      </div>

      <!-- Sosyal medya -->
      <div v-if="!checkout" class="social-media">

        <a
          aria-label="Facebook"
          href="https://www.facebook.com/BJKKartalYuvasi" target="_blank" rel="noopener"
        >
          <strong class="facebook">f</strong>
        </a>

        <a
          aria-label="Instagram"
          href="https://www.instagram.com/KartalYuvasiBJK/" target="_blank" rel="noopener"
        >
          <svg viewBox="0 0 24 24">
            <rect x="3" y="3" width="18" height="18" rx="5"/>
            <circle cx="12" cy="12" r="4"/>
            <circle cx="17.5" cy="6.5" r="1" fill="black"/>
          </svg>
        </a>

        <a
          aria-label="X"
          href="https://twitter.com/BJKKartalYuvasi" target="_blank" rel="noopener"
        >
          <strong class="x-icon">𝕏</strong>
        </a>

        <a
          aria-label="YouTube"
          href="https://www.youtube.com/@Besiktas" target="_blank" rel="noopener"
        >
          <svg viewBox="0 0 28 24">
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

      </div>

      <!-- Alt bağlantılar -->
      <div v-if="!checkout" class="footer-links">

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
            href="https://apps.apple.com/au/app/kartal-yuvası/id6463869811" target="_blank" rel="noopener"
          >
            <small>Download on the</small>
            <strong>App Store</strong>
          </a>

          <a
            class="download-button"
            href="https://play.google.com/store/apps/details?id=com.kartalyuvasiapp&amp;hl=tr" target="_blank" rel="noopener"
          >
            <small>GET IT ON</small>
            <strong>Google Play</strong>
          </a>

        </div>

      </div>

      <!-- Beşiktaş amblemi -->
      <div v-if="!checkout" class="footer-brand">

        <RouterLink to="/" class="crest">

          <img
            src="/images/studio/mark.png"
            alt="Kartal Atölye"
          />

        </RouterLink>

        <strong>
          Kartal Atölye Lisanslı Taraftar Ürünleri
        </strong>

        <nav class="footer-help-links" aria-label="Alt bilgi yardım bağlantıları">
          <RouterLink :to="informationLink('hakkimizda')">Kurumsal</RouterLink>
          <RouterLink :to="informationLink('sikca-sorulan-sorular')">Yardım</RouterLink>
          <RouterLink :to="informationLink('guvenlik')">Güvenlik</RouterLink>
          <RouterLink :to="informationLink('iptal-ve-iade-kosullari')">İade Koşulları</RouterLink>
          <RouterLink :to="informationLink('cerez-tercihleri')" @click.capture="openCookies">Çerez Tercihleri</RouterLink>
        </nav>

      </div>

      <!-- Telif -->
      <div class="copyright">

        <div>
          <p>©2022 Kartal Atölye, Tüm hakları saklıdır.</p>
          <strong>PROJ-E -99</strong>
        </div>

        <small>Eğitim amaçlı arayüz projesi</small>

      </div>

      <!-- Hakkımızda -->
      <div v-if="!checkout" class="about">

        <h2>
          HAYATIN İÇİNDE <strong>KARTAL ATÖLYE!</strong>
        </h2>

        <p>
          2001 yılında büyük Beşiktaş taraftarımızı lisanslı
          ürünlerimizle buluşturmak ve kulübümüze katma
          değer kazandırmak için BJKSTORE adıyla kurulmuştur.
          2007 yılında Yönetim Kurulu kararıyla ismi
          KARTAL ATÖLYE olarak değiştirilmiştir.
          Türk Dil Kurumu, ad değişikliğinin ardından kulübe TDK Onur Ödülü vermiştir.
        </p>
        <p>
          Kartal Atölye, lisanslı Beşiktaş ürünlerini yurt içindeki ve yurt dışındaki
          taraftarlara ulaştırmak için 2011 yılında çevrimiçi mağazasını açmıştır.
        </p>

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
  background: black;
  color: white;
  padding: 20px;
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
  --stadium-width: 100%;
  --stadium-expanded: 112%;
  background-color: var(--color-footer);
  background-image: url('/images/studio/stadium.webp');
  background-size: var(--stadium-width) auto;
  background-position: center 80px;
  background-repeat: no-repeat;
}

@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .footer-background:not(.checkout-background) {
      animation: stadium-size linear both;
      animation-timeline: view();
      animation-range: entry 0% cover 60%;
    }
  }
}

@keyframes stadium-size {
  from { background-size: var(--stadium-width) auto; }
  to { background-size: var(--stadium-expanded) auto; }
}

.checkout-background {
  border-top: 1px solid #dedede;
  background: linear-gradient(#f5f5f5b8, #f5f5f5 92%), url('/images/studio/stadium.webp') center top / cover no-repeat #f5f5f5;
}

/* Marka slider */

.brands {
  --brand-item-width: 130px;
  --brand-gap: 16px;
  --brand-width: 66px;
  --brand-height: 54px;
  width: 100%;
  min-height: 140px;
  padding-block-start: 34px;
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
  height: var(--brand-height);
  display: flex;
  justify-content: center;
  align-items: center;
}

.brand-item img {
  width: var(--brand-width);
  height: var(--brand-height);
  object-fit: contain;
  mix-blend-mode: multiply;
  filter: grayscale(100%);
  transition: filter 0.3s ease;
}

.brand-item img:hover {
  filter: grayscale(0);
}

@media (prefers-reduced-motion: reduce) {
  .brands-group[aria-hidden="true"] {
    display: none;
  }
}

/* Müşteri hizmetleri */

.customer-service {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 40px 20px 24px;
}

.headset {
  width: 32px;
  height: 32px;
  stroke: black;
  stroke-width: 2;
  fill: none;
  margin-bottom: var(--space-2);
}

.customer-service p {
  margin: 0 0 4px;
  font-size: 16px;
}

.phone {
  font-size: 32px;
  font-weight: var(--font-weight-bold);
  line-height: var(--line-standard);
}

.customer-service small {
  margin-top: 2px;
  font-size: 11px;
}

/* Sosyal medya */

.social-media {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: var(--space-4);
  margin: 10px 0 68px;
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
  width: 26px;
  height: 26px;
  fill: none;
  stroke: black;
  stroke-width: 2;
}

.facebook,
.x-icon {
  font-size: 30px;
}

/* Alt bağlantılar */

.footer-links {
  max-width: 1200px;
  margin: auto;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr)) 110px;
  gap: 16px;
  padding: 0 24px 40px;
}

.link-column {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-2);
}

.link-column a {
  border: none;
  background: none;
  text-align: left;
  padding: 0;
  font-size: var(--text-body);
  line-height: var(--line-nav);
  color: black;
}

.link-column a:hover {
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
  width: 110px;
  border-radius: 4px;
  border: 1px solid #555;
  background: black;
  color: white;
  padding: 5px;
  line-height: 1.1;
}

.download-button small {
  display: block;
  font-size: 9px;
}

.download-button strong {
  font-size: 14px;
}

.footer-message {
  text-align: center;
  font-size: 13px;
}

/* Beşiktaş amblemi */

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
  height: 80px;
  overflow: hidden;
}

.crest img {
  width: 414px;
  height: 80px;
  max-width: none;
  transform: translateX(-26px);
}

/* Telif bölümü */

.copyright {
  max-width: 1400px;
  margin: 30px auto 0;
  padding: 20px 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
}

.about {
  max-width: 1400px;
  margin: auto;
  padding: 32px 30px 40px;
  color: #777;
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
  }

  .app-downloads {
    align-items: flex-start;
  }

  .brands {
    --brand-item-width: 102px;
    --brand-gap: 12px;
    --brand-width: 60px;
    --brand-height: 50px;
    min-height: 109px;
    padding-block-start: 36px;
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
    gap: 20px 16px;
    padding: 0 16px 32px;
  }

  .link-column a {
    overflow-wrap: anywhere;
  }

  .app-downloads {
    grid-column: 1 / -1;
    flex-direction: row;
    flex-wrap: wrap;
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
    margin: 10px 0 36px;
  }

  .footer-background:not(.checkout-background) {
    --stadium-width: 140%;
    --stadium-expanded: 155%;
    background-position: center 54%;
  }

  .customer-service {
    padding-top: 62px;
  }

  .link-column a {
    font-size: 14px;
  }

  .about {
    padding: 28px 16px;
  }
}
.brand-name { display: block; padding: 10px; font-weight: 700; text-align: center; white-space: nowrap; }
</style>
