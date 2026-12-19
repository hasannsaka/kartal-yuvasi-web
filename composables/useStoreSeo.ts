import type { MaybeRefOrGetter } from 'vue'

export function useStoreSeo(title: MaybeRefOrGetter<string>, description?: MaybeRefOrGetter<string>, image?: MaybeRefOrGetter<string | undefined>) {
  const text = () => description ? toValue(description) : toValue(title) + ' · Spor giyim ve taraftar ürünleri kataloğu.'
  const requestOrigin = useRequestURL().origin
  const configured = useRuntimeConfig().public.siteUrl
  const origin = URL.canParse(configured) ? configured : requestOrigin
  useSeoMeta({
    title: () => toValue(title),
    description: text,
    ogTitle: () => toValue(title),
    ogDescription: text,
    ogType: 'website',
    ogImage: () => new URL(toValue(image) || '/images/studio/hero-season.webp', origin).href,
  })
}
