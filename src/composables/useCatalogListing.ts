import type { CatalogFilters, Product } from '../../types/commerce'
import { computed, type Ref } from 'vue'
import { useRoute, useRouter, type LocationQueryRaw } from 'vue-router'
import { catalogSortOptions, filterCatalogProducts, getCatalogFields, parseCatalogPrice } from '../data/catalog.js'

const pageSize = 12

export function useCatalogListing(source: Readonly<Ref<Product[]>>, retainedQueryKeys: string[] = []) {
  const route = useRoute()
  const router = useRouter()
  const fields = computed(() => getCatalogFields(source.value))
  const filters = computed(() => {
    const values: CatalogFilters = { min: parseCatalogPrice(route.query.min), max: parseCatalogPrice(route.query.max) }
    for (const { key, options } of fields.value) {
      values[key] = options.find(option => option.value === route.query[key])?.value
    }
    return values
  })
  const sort = computed(() => catalogSortOptions.find(option => option.value === route.query.sort)?.value ?? '')
  const products = computed(() => filterCatalogProducts(source.value, filters.value, sort.value))
  const page = computed(() => {
    const requested = Number(route.query.sayfa)
    return Number.isSafeInteger(requested) && requested > 0
      ? Math.min(requested, Math.max(1, Math.ceil(products.value.length / pageSize)))
      : 1
  })
  const visibleProducts = computed(() => products.value.slice(0, page.value * pageSize))

  function replaceQuery(values: LocationQueryRaw) {
    const retained = Object.fromEntries(retainedQueryKeys.map(key => [key, route.query[key]]))
    const query = Object.fromEntries(Object.entries({ ...retained, ...values })
      .filter(([, value]) => value !== undefined && value !== ''))
    router.replace({ path: route.path, query })
  }

  function loadMore() {
    if (visibleProducts.value.length < products.value.length) {
      replaceQuery({ ...route.query, sayfa: page.value + 1 })
    }
  }

  function updateFilters(patch: CatalogFilters) {
    replaceQuery({ ...filters.value, sort: sort.value, ...patch })
  }

  function clearFilters() {
    replaceQuery({ sort: sort.value })
  }

  return { fields, filters, sort, products, visibleProducts, loadMore, updateFilters, clearFilters }
}
