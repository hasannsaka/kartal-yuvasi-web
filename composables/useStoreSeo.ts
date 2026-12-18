import type { MaybeRefOrGetter } from 'vue'

export function useStoreSeo(title: MaybeRefOrGetter<string>, description?: MaybeRefOrGetter<string>, image?: MaybeRefOrGetter<string | undefined>) {
  const text = () => description ? toValue(description) : toValue(title) + ' · Kartal Atölye spor giyim mağazası.'
  useSeoMeta({
    title: () => toValue(title),
    description: text,
    ogTitle: () => toValue(title),
    ogDescription: text,
    ogImage: () => image ? toValue(image) : undefined,
  })
}
