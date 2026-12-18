import { loadSearchCatalog } from './catalogSource.js'
import { matchSearchProducts, prepareSearchCatalog } from './searchMatching.js'

let prepared: ReturnType<typeof prepareSearchCatalog> | undefined

export async function searchProducts(query: string, includeSeparateCollections = false) {
  if (!prepared) {
    const rows = await loadSearchCatalog()
    if (!rows) return undefined
    prepared ??= prepareSearchCatalog(rows)
  }
  return matchSearchProducts(prepared, query, includeSeparateCollections)
}
