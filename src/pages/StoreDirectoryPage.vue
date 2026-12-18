<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref } from 'vue'
import StoreRegionSelect from '../components/molecules/StoreRegionSelect.vue'
import StoreCard from '../components/molecules/StoreCard.vue'
import StoreMap from '../components/organisms/StoreMap.vue'
import MainTemplate from '../components/templates/MainTemplate.vue'
import { districtsIn, filterStores, nearestStoreRegion, storeCities, storeDirectorySource } from '../data/storeDirectory'

const city = ref('')
const district = ref('')
const selected = ref('')
const list = ref<HTMLElement | null>(null)
const map = ref<HTMLElement | null>(null)
const locationBusy = ref(false)
const locationMessage = ref('')
const stores = computed(() => filterStores(city.value, district.value))
const districts = computed(() => districtsIn(city.value))
let active = true

function chooseRegion(nextCity: string, nextDistrict = '') {
  city.value = nextCity
  district.value = nextDistrict
  selected.value = ''
  locationMessage.value = ''
  list.value?.scrollTo({ top: 0 })
}

async function chooseStore(id: string, fromMap = false) {
  selected.value = id
  const stacked = window.matchMedia('(max-width: 760px)').matches
  if (!fromMap) {
    if (stacked) map.value?.scrollIntoView({ block: 'start' })
    return
  }
  await nextTick()
  const viewport = list.value
  const card = viewport?.querySelector('.store-card.selected')
  if (stacked) card?.scrollIntoView({ block: 'start' })
  else if (card && viewport) viewport.scrollTop += card.getBoundingClientRect().top - viewport.getBoundingClientRect().top - 42
}

function locate() {
  if (locationBusy.value) return
  if (!navigator.geolocation) {
    locationMessage.value = 'Tarayıcı konumu kullanılamıyor. Şehir ve ilçe seçebilirsin.'
    return
  }
  locationBusy.value = true
  locationMessage.value = ''
  navigator.geolocation.getCurrentPosition(({ coords }) => {
    if (!active) return
    locationBusy.value = false
    const nearby = nearestStoreRegion(coords.latitude, coords.longitude)
    if (!nearby) return
    chooseRegion(nearby.city, nearby.district)
    locationMessage.value = `${nearby.name} bölgesindeki mağazalar gösteriliyor.`
  }, error => {
    if (!active) return
    locationBusy.value = false
    locationMessage.value = error.code === 1
      ? 'Konum izni verilmedi. Şehir ve ilçe seçebilirsin.'
      : 'Konum alınamadı. Şehir ve ilçe seçebilirsin.'
  }, { maximumAge: 0, timeout: 8000 })
}

onBeforeUnmount(() => { active = false })
</script>

<template>
  <MainTemplate compact>
    <section class="store-directory">
      <h1>Satış Noktaları</h1>
      <div class="store-layout">
        <div class="store-controls">
          <div class="store-filters">
            <StoreRegionSelect label="Şehir" caption="Şehir Seçin" placeholder="Şehir Seçin" :options="storeCities" :model-value="city" @update:model-value="chooseRegion($event)" />
            <StoreRegionSelect label="İlçe" caption="İlçe Seçiniz" :placeholder="city ? 'Tüm ilçeler' : 'İlçe Seçiniz'" :options="districts" :model-value="district" :disabled="!city || !districts.length" @update:model-value="chooseRegion(city, $event)" />
          </div>
          <div class="store-actions">
            <span>veya</span>
            <button type="button" :disabled="locationBusy" @click="locate">{{ locationBusy ? 'Konum alınıyor' : 'Lokasyonumu Kullan' }}</button>
            <button v-if="city" type="button" class="clear-stores" @click="chooseRegion('')">Filtreyi temizle</button>
          </div>
          <p v-if="locationMessage" class="location-status" role="status">{{ locationMessage }}</p>
          <p class="store-stock"><span aria-hidden="true">i</span> Güncel stok bilgisi için mağazaya danışın.</p>
        </div>
        <section ref="list" class="store-results" aria-labelledby="store-result-title">
          <h2 id="store-result-title" role="status">{{ stores.length }} mağaza</h2>
          <StoreCard v-for="store in stores" :key="store.id" :store="store" :selected="selected === store.id" @select="chooseStore(store.id)" />
          <p v-if="!stores.length">Seçili bölgede mağaza bulunamadı.</p>
        </section>
        <div ref="map" class="directory-map">
          <StoreMap :stores="stores" :city="city" :district="district" :selected="selected" @region="chooseRegion" @store="chooseStore($event, true)" />
        </div>
      </div>
      <p class="store-source">Mağaza bilgileri <a :href="storeDirectorySource" target="_blank" rel="noopener">resmî dizinden</a> alınmıştır. İsteğe bağlı konum seçimi bu tarayıcıda işlenir.</p>
    </section>
  </MainTemplate>
</template>

<style scoped>
.store-directory { max-width: 1440px; margin: 0 auto; padding: clamp(64px, 5.55vw, 80px) clamp(16px, 4.15vw, 60px) 56px; }
.store-directory h1 { margin: 0 0 16px; font-size: 24px; line-height: 1; font-weight: var(--font-weight-bold); text-transform: uppercase; }
.store-layout { display: grid; grid-template-columns: minmax(295px, 430px) minmax(0, 1fr); grid-template-rows: auto 1fr; grid-template-areas: 'controls map' 'list map'; gap: 0 clamp(18px, 2.3vw, 33px); align-items: start; }
.store-controls { grid-area: controls; min-width: 0; padding-bottom: 34px; }
.store-filters { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
.store-actions { display: grid; justify-items: center; gap: 16px; margin-block: 22px 20px; }
.store-actions > span { line-height: 22px; }
.store-actions button { min-width: min(232px, 100%); min-height: 45px; padding: 8px 16px; border: 1px solid var(--control-border); background: transparent; color: inherit; font-size: 16px; font-weight: 700; text-transform: uppercase; }
.store-actions .clear-stores { min-width: 0; border-color: transparent; background: transparent; text-decoration: underline; }
.location-status { padding: 8px; margin: 0 0 12px; background: var(--color-white); }
.store-stock { display: flex; align-items: center; gap: 8px; margin: 0; padding: 14px 10px; background: #eee; }
.store-stock span { flex: none; display: grid; place-items: center; width: 18px; height: 18px; border-radius: 50%; background: #191919; color: white; font-size: 12px; }
.store-source { font-size: 13px; }
.store-source a { text-decoration: underline; }
.store-results { grid-area: list; min-width: 0; max-height: 440px; overflow: auto; scrollbar-width: thin; border-top: 1px solid var(--control-border); }
.store-results h2 { position: sticky; top: 0; z-index: 1; margin: 0; padding: 14px 6px 8px; background: var(--color-white); font-size: 16px; }
.directory-map { grid-area: map; }
.directory-map :deep(.map-viewport:not(:fullscreen, .expanded)) { height: 500px; }
@media (max-width: 760px) {
  .store-layout { grid-template-columns: minmax(0, 1fr); grid-template-areas: 'controls' 'map' 'list'; gap: 14px; }
  .store-results { max-height: none; }
  .store-results h2 { position: static; }
  .store-controls { padding: 20px; background: var(--color-surface); }
  .directory-map, .store-results :deep(.store-card) { scroll-margin-top: calc(var(--header-mobile-height) + 8px); }
  .directory-map :deep(.map-viewport:not(:fullscreen, .expanded)) { height: 340px; }
}
</style>
