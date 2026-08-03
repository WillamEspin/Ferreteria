<template>
  <section class="max-w-7xl mx-auto px-4 py-12">
    <h2 v-if="config.title" class="text-2xl font-bold mb-8 text-center">{{ config.title }}</h2>
    <div class="flex flex-wrap items-center justify-center gap-8">
      <NuxtLink
        v-for="brand in brands"
        :key="brand.id"
        :to="`/products?brand=${brand.id}`"
        class="grayscale hover:grayscale-0 transition-all duration-300"
      >
        <img
          :src="brand.logo || 'https://placehold.co/150x60/e0e0e0/666?text=' + brand.name"
          :alt="brand.name"
          class="h-12 object-contain"
        />
      </NuxtLink>
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
const api = useApi()

const brands = ref<any[]>([])

onMounted(async () => {
  try {
    const { data } = await api.get('/brands/active')
    brands.value = data.data || []
  } catch {
    brands.value = []
  }
})
</script>
