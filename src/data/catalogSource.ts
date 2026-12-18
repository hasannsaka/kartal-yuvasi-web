import type { CatalogLinks, Product } from '../../types/commerce'

let links: Promise<CatalogLinks | undefined> | undefined
let search: Promise<Product[] | undefined> | undefined

async function request<T>(file: string): Promise<T | undefined> {
  try {
    const response = await fetch('/catalog/' + file + '.json')
    return response.ok ? await response.json() as T : undefined
  } catch {
    return undefined
  }
}

export function loadCatalogLinks() {
  return links ??= request<CatalogLinks>('links').then(data => {
    if (!data) links = undefined
    return data
  })
}

export function loadSearchCatalog() {
  return search ??= request<Product[]>('search').then(data => {
    if (!data) search = undefined
    return data
  })
}
