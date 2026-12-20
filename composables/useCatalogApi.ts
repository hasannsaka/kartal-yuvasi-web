import type { ApiSuccess } from '~/types/commerce'
import type { MaybeRefOrGetter } from 'vue'

export function useCatalogApi<T>(
  path: MaybeRefOrGetter<string>,
  query?: MaybeRefOrGetter<Record<string, string | number>>,
  options?: { lazy?: boolean },
) {
  const { public: { catalogApi } } = useRuntimeConfig()
  return useFetch<ApiSuccess<T>>(computed(() => toValue(path)), {
    baseURL: catalogApi || '/catalog-api',
    query: query === undefined ? undefined : computed(() => toValue(query)),
    lazy: options?.lazy,
  })
}
