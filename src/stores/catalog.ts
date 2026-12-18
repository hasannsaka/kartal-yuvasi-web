import { defineStore } from 'pinia'
import type { Product } from '../../types/commerce'

export const useCatalogStore = defineStore('catalog', () => {
  const preview = ref<Product>()
  function showPreview(product: Product) { preview.value = product }
  function closePreview() { preview.value = undefined }
  return { preview, showPreview, closePreview }
})
