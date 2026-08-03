<template>
  <div>
    <StoreBreadcrumb :config="{ home_text: 'Inicio' }" />
    <div v-if="loading" class="d-flex justify-center pa-8">
      <span>Cargando...</span>
    </div>
    <div v-else-if="pageContent" :class="pageContent.layout === 'boxed' ? 'max-w-4xl mx-auto px-4' : ''">
      <div v-if="pageContent.title" class="text-2xl font-bold mb-4 px-4">{{ pageContent.title }}</div>
      <template v-if="pageContent.sections?.length">
        <div
          v-for="section in pageContent.sections"
          :key="section.id"
          :style="{ background: section.bg_color }"
          :class="section.padding"
        >
          <div :class="getSizeClass(section.size)">
            <div
              :class="{
                'text-left': section.align === 'left',
                'text-center': section.align === 'center',
                'text-right': section.align === 'right',
              }"
              v-html="renderSection(section)"
            />
          </div>
        </div>
      </template>
      <div v-else class="px-4" v-html="pageContent.content" />
    </div>
    <StorePageRenderer v-else :components="pageComponents" />
  </div>
</template>

<script setup lang="ts">
interface Section {
  id: string
  type: string
  content: string
  size: string
  align: string
  bg_color: string
  text_color: string
  padding: string
}

const route = useRoute()
const api = useApi()
const pageComponents = ref<any[]>([])
const pageContent = ref<any>(null)
const loading = ref(true)

function getSizeClass(size: string) {
  const map: Record<string, string> = {
    full: 'w-full',
    container: 'max-w-6xl mx-auto px-4',
    narrow: 'max-w-3xl mx-auto px-4',
  }
  return map[size] || 'w-full'
}

function renderSection(section: Section): string {
  if (section.type === 'text') {
    return `<div style="color:${section.text_color}">${section.content || ''}</div>`
  }
  if (section.type === 'html') {
    return section.content || ''
  }
  if (section.type === 'separator') {
    return '<hr class="border-t-2 border-gray-200 my-4" />'
  }
  if (section.type === 'image') {
    return section.content
      ? `<img src="${section.content}" class="max-w-full h-auto" style="max-height:400px" />`
      : ''
  }
  if (section.type === 'banner') {
    return `<div class="p-8 rounded text-center" style="background:${section.bg_color};color:${section.text_color}"><div class="text-xl font-bold mb-2">${section.content || ''}</div></div>`
  }
  if (section.type === 'products') {
    return '<div class="grid grid-cols-2 md:grid-cols-4 gap-4">' + Array(4).fill(0).map(() =>
      '<div class="border rounded p-4 text-center"><div class="bg-gray-100 h-32 mb-2 rounded"></div><div class="text-sm font-medium">Producto</div><div class="text-xs text-gray-500">$0.00</div></div>'
    ).join('') + '</div>'
  }
  return section.content || ''
}

onMounted(async () => {
  loading.value = true
  try {
    const { data } = await api.get(`/pages/${route.params.slug}/by-slug`)
    if (data?.data?.components?.length) {
      pageComponents.value = data.data.components
      loading.value = false
      return
    }
  }
  catch {}
  try {
    const { data } = await api.get(`/store-settings/page/${route.params.slug}`)
    if (data?.data?.sections?.length || data?.data?.content || data?.data?.title) {
      pageContent.value = data.data
      if (pageContent.value.css) {
        useHead({ style: [{ children: pageContent.value.css }] })
      }
      loading.value = false
      return
    }
  }
  catch {}
  loading.value = false
})
</script>
