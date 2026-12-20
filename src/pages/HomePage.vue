<script setup lang="ts">
import EmptyState from '../components/atoms/EmptyState.vue'
import LoadingStatus from '../components/atoms/LoadingStatus.vue'
import MainTemplate from '../components/templates/MainTemplate.vue'
import HeroSlider from '../components/organisms/HeroSlider.vue'
import ProductCarousel from '../components/organisms/ProductCarousel.vue'
import CampaignGrid from '../components/organisms/CampaignGrid.vue'
import JerseyCustomizer from '../components/organisms/JerseyCustomizer.vue'
import HomeCategorySlider from '../components/organisms/HomeCategorySlider.vue'

import { bestSellerProducts } from '../data/products'

import { campaigns } from '../data/campaigns'
import { collectionBanners } from '../data/homeCollections'
import type { Banner, Product } from '~/types/commerce'
const [products, banners] = await Promise.all([
  useCatalogApi<Product[]>('/products', { sort: 'newest', limit: 12 }, { lazy: true }),
  useCatalogApi<Banner[]>('/banners', undefined, { lazy: true }),
])
const { data: rows, status: productStatus, refresh: refreshProducts } = products
const { data: slides, status: bannerStatus, refresh: refreshBanners } = banners
</script>

<template>
  <MainTemplate>

    <HeroSlider v-if="bannerStatus === 'success' && slides?.data.length" :slides="slides.data" />
    <section v-else class="catalog-status" aria-label="Kampanya görselleri">
      <LoadingStatus v-if="bannerStatus === 'idle' || bannerStatus === 'pending'" message="Kampanya görselleri yükleniyor…" />
      <template v-else-if="bannerStatus === 'error'">
        <p role="alert">Kampanya görselleri yüklenemedi.</p>
        <button type="button" class="market-button market-button--secondary" @click="refreshBanners()">Tekrar dene</button>
      </template>
      <EmptyState v-else message="Şu anda gösterilecek kampanya görseli yok." />
    </section>

    <ProductCarousel v-if="productStatus === 'success' && rows?.data.length" title="En Yeniler" :products="rows.data" />
    <section v-else class="catalog-status" aria-labelledby="newest-products-heading">
      <h2 id="newest-products-heading">En Yeniler</h2>
      <LoadingStatus v-if="productStatus === 'idle' || productStatus === 'pending'" message="Yeni ürünler yükleniyor…" />
      <template v-else-if="productStatus === 'error'">
        <p role="alert">Yeni ürünler yüklenemedi.</p>
        <button type="button" class="market-button market-button--secondary" @click="refreshProducts()">Tekrar dene</button>
      </template>
      <EmptyState v-else message="Şu anda gösterilecek yeni ürün yok." />
    </section>

    <CampaignGrid
      :campaigns="campaigns"
    />

    <ProductCarousel
      title="En Çok Satanlar"
      :products="bestSellerProducts"
    />
    <JerseyCustomizer />
    <CampaignGrid :campaigns="collectionBanners" collection />
    <HomeCategorySlider />

  </MainTemplate>
</template>

<style scoped>.catalog-status { margin: 16px var(--storefront-gutter); }</style>
