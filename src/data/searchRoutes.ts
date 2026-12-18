export function readSearchQuery(value: unknown) {
  return typeof value === 'string' ? value.trim() : ''
}

export function searchLocation(query: string) {
  return { name: 'search', query: { q: query } }
}
