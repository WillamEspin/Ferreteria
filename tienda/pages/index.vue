<template>
  <div>
    <template v-if="pageSections?.length">
      <div v-for="section in pageSections" :key="section.id" :style="{ background: section.bg_color }" :class="section.padding">
        <div :class="getSizeClass(section.size)">
          <div :class="{ 'text-left': section.align === 'left', 'text-center': section.align === 'center', 'text-right': section.align === 'right' }" v-html="renderSection(section)" />
        </div>
      </div>
    </template>
    <StorePageRenderer v-else :components="pageComponents" />
  </div>
</template>

<script setup lang="ts">
interface Section {
  id: string; type: string; content: string; size: string; align: string; bg_color: string; text_color: string; padding: string
}

const config = useRuntimeConfig()

const pageComponents = ref<any[]>([])
const pageSections = ref<Section[] | null>(null)

useSeo({ title: 'Inicio' })

function getSizeClass(size: string) {
  const map: Record<string, string> = { full: 'w-full', container: 'max-w-6xl mx-auto px-4', narrow: 'max-w-3xl mx-auto px-4' }
  return map[size] || 'w-full'
}

function renderSection(section: Section): string {
  if (section.type === 'text') return `<div style="color:${section.text_color}">${section.content || ''}</div>`
  if (section.type === 'html') return section.content || ''
  if (section.type === 'separator') return '<hr class="border-t-2 border-gray-200 my-4" />'
  if (section.type === 'image') return section.content ? `<img src="${section.content}" class="max-w-full h-auto" style="max-height:400px" />` : ''
  if (section.type === 'banner') return `<div class="p-8 rounded text-center" style="background:${section.bg_color};color:${section.text_color}"><div class="text-xl font-bold mb-2">${section.content || ''}</div></div>`
  return section.content || ''
}

const { data: pageData } = await useAsyncData('home-page', () =>
  $fetch(`${config.public.apiBaseUrl}/pages/home`).catch(() => ({ data: null }))
)

const { data: sectionsData } = await useAsyncData('home-sections', () =>
  $fetch(`${config.public.apiBaseUrl}/store-settings/page/inicio`).catch(() => ({ data: null }))
)

if (pageData.value?.data?.components?.length) {
  pageComponents.value = pageData.value.data.components
} else if (sectionsData.value?.data?.sections?.length) {
  pageSections.value = sectionsData.value.data.sections
} else {
  pageComponents.value = getDefaultHomeComponents()
}

function getDefaultHomeComponents() {
  return [
    {
      id: 'slider-1',
      type: 'slider',
      config: {
        slides: [
          { image: 'https://placehold.co/1920x600/orange/white?text=Ofertas+Especiales', title: 'Ofertas Especiales', subtitle: 'Hasta 50% de descuento' },
          { image: 'https://placehold.co/1920x600/333/white?text=Herramientas+Profesionales', title: 'Herramientas Profesionales', subtitle: 'Calidad y garantía' },
        ],
        autoplay: true,
        interval: 5000,
      },
    },
    {
      id: 'categories-1',
      type: 'categories',
      config: { title: 'Categorías', layout: 'grid' },
    },
    {
      id: 'products-featured',
      type: 'products',
      config: { title: 'Productos Destacados', type: 'featured', limit: 8, layout: 'grid' },
    },
    {
      id: 'brands-1',
      type: 'brands',
      config: { title: 'Nuestras Marcas', layout: 'carousel' },
    },
    {
      id: 'promotions-1',
      type: 'promotions',
      config: { title: 'Promociones', layout: 'grid' },
    },
  ]
}
</script>
