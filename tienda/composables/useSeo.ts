export function useSeo(opts: {
  title?: string | Ref<string | undefined> | (() => string | undefined)
  description?: string | Ref<string | undefined> | (() => string | undefined)
  image?: string | Ref<string | undefined> | (() => string | undefined)
  url?: string | Ref<string | undefined> | (() => string | undefined)
}) {
  const resolveTitle = computed(() => {
    const t = unref(opts.title) || ''
    return t ? `${t} | Ferretería` : 'Ferretería - Tu tienda de confianza'
  })
  const resolveDescription = computed(() =>
    unref(opts.description) || 'Encuentra herramientas, materiales y productos para tu hogar y construcción. Envío a todo México.'
  )
  const resolveImage = computed(() =>
    unref(opts.image) || '/og-image.jpg'
  )
  const resolveUrl = computed(() => unref(opts.url))

  useHead({
    title: resolveTitle,
    meta: computed(() => [
      { name: 'description', content: resolveDescription.value },
      { name: 'og:title', content: resolveTitle.value },
      { name: 'og:description', content: resolveDescription.value },
      { name: 'og:image', content: resolveImage.value },
      { name: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: resolveTitle.value },
      { name: 'twitter:description', content: resolveDescription.value },
      { name: 'twitter:image', content: resolveImage.value },
    ]),
    link: computed(() => resolveUrl.value ? [{ rel: 'canonical', href: resolveUrl.value }] : []),
  })
}
