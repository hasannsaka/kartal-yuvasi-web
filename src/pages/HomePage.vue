<script setup lang="ts">
import MainTemplate from '../components/templates/MainTemplate.vue'
import HeroSlider from '../components/organisms/HeroSlider.vue'
import ProductCarousel from '../components/organisms/ProductCarousel.vue'
import CampaignGrid from '../components/organisms/CampaignGrid.vue'
import JerseyCustomizer from '../components/organisms/JerseyCustomizer.vue'
import HomeCategorySlider from '../components/organisms/HomeCategorySlider.vue'

import {
  newestProducts,
  bestSellerProducts
} from '../data/products'

import { campaigns } from '../data/campaigns'
import { collectionBanners } from '../data/homeCollections'
import type { Banner, Product } from '~/types/commerce'
const { data: rows, error: catalogError } = await useCatalogApi<Product[]>('/products', { sort: 'newest', limit: 12 })
const { data: slides } = await useCatalogApi<Banner[]>('/banners')

</script>

<template>
  <MainTemplate>

    <HeroSlider :slides="slides?.data" />
    <p v-if="catalogError" role="status" class="market-content">Katalog bağlantısı kesildi. Örnek ürünler gösteriliyor.</p>

    <ProductCarousel
      title="En Yeniler"
      :products="rows?.data?.length ? rows.data : newestProducts"
    />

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
