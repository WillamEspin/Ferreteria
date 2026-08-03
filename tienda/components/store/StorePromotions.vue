<template>
  <section class="max-w-7xl mx-auto px-4 py-12">
    <h2 v-if="config.title" class="text-2xl font-bold mb-8">{{ config.title }}</h2>

    <div v-if="loading" class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div v-for="i in 2" :key="i" class="h-48 bg-gray-200 animate-pulse rounded-xl" />
    </div>

    <div v-else-if="promotions.length" class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <NuxtLink
        v-for="promo in promotions"
        :key="promo.id"
        :to="`/products/${promo.slug}`"
        class="relative bg-gradient-to-r from-orange-600 to-orange-800 text-white rounded-xl overflow-hidden hover:shadow-lg transition-shadow group"
      >
        <div v-if="promo.images?.[0]?.url" class="absolute inset-0 opacity-20">
          <img :src="promo.images[0].url" :alt="promo.name" class="w-full h-full object-cover" />
        </div>
        <div class="relative p-8">
          <span class="inline-block bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full mb-3">
            -{{ discount(promo) }}%
          </span>
          <h3 class="text-xl font-bold mb-1 line-clamp-2">{{ promo.name }}</h3>
          <p class="text-orange-100 mb-4 text-sm">
            <span class="line-through text-orange-300">${{ formatPrice(promo.price) }}</span>
            &nbsp;${{ formatPrice(promo.sale_price) }}
          </p>
          <span class="inline-block bg-white text-orange-600 px-6 py-2 rounded-lg font-medium group-hover:bg-orange-50">
            Ver oferta
          </span>
        </div>
      </NuxtLink>
    </div>

    <div v-else class="text-center text-gray-500 py-8">
      No hay promociones activas por el momento.
    </div>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{ config: Record<string, any> }>()
const api = useApi()

const promotions = ref<any[]>([])
const loading = ref(true)

function formatPrice(price: number) {
  return (price || 0).toLocaleString('es-MX', { minimumFractionDigits: 2 })
}

function discount(promo: any) {
  if (!promo.sale_price || !promo.price) return 0
  return Math.round((1 - promo.sale_price / promo.price) * 100)
}

onMounted(async () => {
  loading.value = true
  try {
    const { data } = await api.get('/products/on-sale', {
      params: { per_page: props.config.limit || 4 },
    })
    promotions.value = (data.data || []).slice(0, props.config.limit || 4)
  } catch {
    promotions.value = []
  } finally {
    loading.value = false
  }
})
</script>
