import type { DirectoryStore, StoreRegion } from '../../types/commerce'
import addresses from './officialStoreAddresses.json' with { type: 'json' }
import regions from './storeRegions.json' with { type: 'json' }

export const storeDirectorySource = addresses.source
const cities: Record<string, string> = addresses.cities
const zones: Record<string, StoreRegion> = regions.zones
export const stores: DirectoryStore[] = addresses.stores.map(store => ({
  ...store,
  cityName: cities[store.city],
  region: zones[store.city + '/' + store.district]
}))

export const storeCities = Object.entries(addresses.cities)
  .map(([id, name]) => ({ id, name }))
  .sort((a, b) => a.name.localeCompare(b.name, 'tr'))

export function filterStores(city = '', district = '') {
  return stores.filter(store => (!city || store.city === city) && (!district || store.district === district))
}

export function districtsIn(city: string) {
  if (!city) return []
  const districts = new Map(filterStores(city).filter(store => store.district).map(store => [store.district, store.districtName]))
  return [...districts].map(([id, name]) => ({ id, name })).sort((a, b) => a.name.localeCompare(b.name, 'tr'))
}

export function nearestStoreRegion(latitude: number, longitude: number) {
  const radians = Math.PI / 180
  const positionLatitude = latitude * radians
  let nearest: DirectoryStore | undefined
  let distance = Infinity
  for (const store of stores) {
    if (!store.region?.coordinate) continue
    const [x, y] = store.region.coordinate
    const latitudeDistance = (y - latitude) * radians
    const longitudeDistance = (x - longitude) * radians
    const score = Math.sin(latitudeDistance / 2) ** 2 + Math.cos(positionLatitude) * Math.cos(y * radians) * Math.sin(longitudeDistance / 2) ** 2
    if (score < distance) {
      nearest = store
      distance = score
    }
  }
  return nearest && { city: nearest.city, district: nearest.district, name: nearest.region?.name ?? nearest.name }
}
