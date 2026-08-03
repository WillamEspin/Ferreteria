<template>
  <section class="max-w-7xl mx-auto px-4 py-8">
    <div v-if="loading" class="grid gap-4" :style="{ gridTemplateColumns: `repeat(${visibleCount}, minmax(0, 1fr))` }">
      <div v-for="i in visibleCount" :key="i" class="h-64 bg-gray-200 animate-pulse rounded-lg" />
    </div>

    <template v-else-if="items.length">
      <div class="overflow-hidden">
        <div
          class="flex transition-transform duration-500 gap-4"
          :style="{ transform: `translateX(-${currentSlide * slideWidth}px)` }"
        >
          <div
            v-for="(item, idx) in items"
            :key="idx"
            class="flex-shrink-0 bg-white rounded-lg shadow-sm p-4 overflow-hidden"
            :style="{ width: slideWidth + 'px' }"
          >
            <img :src="item.image || 'https://placehold.co/300x300/e0e0e0/666'" :alt="item.title || ''" class="w-full aspect-square object-cover rounded-lg mb-3" />
            <h3 v-if="item.title" class="font-medium text-sm line-clamp-2">{{ item.title }}</h3>
            <p v-if="item.description" class="text-xs text-gray-500 mt-1 line-clamp-2">{{ item.description }}</p>
            <NuxtLink
              v-if="item.link"
              :to="item.link"
              class="inline-block mt-2 text-orange-600 text-xs font-medium hover:underline"
            >
              Ver más
            </NuxtLink>
          </div>
        </div>
      </div>
      <div v-if="items.length > visibleCount" class="flex justify-center space-x-2 mt-4">
        <button class="px-4 py-2 text-sm border rounded hover:bg-gray-100" @click="prev">Anterior</button>
        <button class="px-4 py-2 text-sm border rounded hover:bg-gray-100" @click="next">Siguiente</button>
      </div>
    </template>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{ config: Record<string, any> }>()
const api = useApi()

const visibleCount = 4
const slideWidth = 280
const currentSlide = ref(0)
const loading = ref(true)
const items = ref<any[]>([])

function formatPrice(price: number) {
  return (price || 0).toLocaleString('es-MX', { minimumFractionDigits: 2 })
}

function toSlides(products: any[]): any[] {
  return products.map((p: any) => ({
    image: p.images?.[0]?.url || '',
    title: p.name,
    description: p.sale_price
      ? `$ ${formatPrice(p.sale_price)} (antes $ ${formatPrice(p.price)})`
      : `$ ${formatPrice(p.price)}`,
    link: `/products/${p.slug}`,
  }))
}

function next() {
  const max = Math.max(0, items.value.length - visibleCount)
  currentSlide.value = Math.min(currentSlide.value + 1, max)
}

function prev() {
  currentSlide.value = Math.max(0, currentSlide.value - 1)
}

onMounted(async () => {
  loading.value = true
  const custom = props.config.items || []
  if (props.config.source === 'custom' || (custom.length && props.config.source !== 'on-sale' && props.config.source !== 'featured')) {
    items.value = custom
    loading.value = false
    return
  }

  try {
    const endpoint = props.config.source === 'featured' ? '/products/featured' : '/products/on-sale'
    const { data } = await api.get(endpoint, {
      params: { per_page: props.config.limit || 8 },
    })
    items.value = toSlides(data.data || [])
  } catch {
    items.value = custom
  } finally {
    loading.value = false
  }
})
</script>
