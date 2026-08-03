<template>
  <section class="max-w-7xl mx-auto px-4 py-12">
    <h2 v-if="config.title" class="text-2xl font-bold mb-8 text-center">{{ config.title }}</h2>
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
      <NuxtLink
        v-for="cat in categories"
        :key="cat.id"
        :to="`/products?category=${cat.id}`"
        class="group relative bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow"
      >
        <div class="aspect-square bg-gray-100">
          <img
            :src="cat.image || 'https://placehold.co/400x400/e0e0e0/666?text=' + cat.name"
            :alt="cat.name"
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div class="absolute bottom-0 left-0 right-0 p-4">
          <h3 class="text-white font-semibold text-lg">{{ cat.name }}</h3>
          <p v-if="cat.products_count !== undefined" class="text-white/80 text-sm">{{ cat.products_count }} productos</p>
        </div>
      </NuxtLink>
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
const api = useApi()

const categories = ref<any[]>([])

onMounted(async () => {
  try {
    const { data } = await api.get('/categories')
    categories.value = (data.data || []).filter((c: any) => c.is_active)
  } catch {
    categories.value = []
  }
})
</script>
