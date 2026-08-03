<template>
  <section class="max-w-7xl mx-auto px-4 py-12">
    <h2 v-if="config.title" class="text-2xl font-bold mb-8">{{ config.title }}</h2>

    <div v-if="loading" class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div v-for="i in limit" :key="i" class="h-72 bg-gray-200 animate-pulse rounded-lg" />
    </div>

    <div v-else-if="posts.length" class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <article
        v-for="post in posts"
        :key="post.id"
        class="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow group"
      >
        <div class="h-48 bg-gray-200 overflow-hidden">
          <img
            :src="post.featured_image || 'https://placehold.co/600x400/e0e0e0/666?text=Blog'"
            :alt="post.title"
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div class="p-4">
          <p class="text-xs text-gray-500 mb-2">{{ formatDate(post.published_at) }}</p>
          <h3 class="font-semibold mb-2 line-clamp-2 group-hover:text-orange-600">{{ post.title }}</h3>
          <p v-if="post.excerpt" class="text-sm text-gray-600 line-clamp-3">{{ post.excerpt }}</p>
        </div>
      </article>
    </div>

    <div v-else class="text-center text-gray-500 py-8">
      Aún no hay publicaciones.
    </div>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{ config: Record<string, any> }>()
const api = useApi()

const limit = computed(() => props.config.limit || 3)
const posts = ref<any[]>([])
const loading = ref(true)

function formatDate(date: string) {
  if (!date) return ''
  return new Date(date).toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' })
}

onMounted(async () => {
  loading.value = true
  try {
    const { data } = await api.get('/posts', { params: { per_page: limit.value } })
    posts.value = data.data || []
  } catch {
    posts.value = []
  } finally {
    loading.value = false
  }
})
</script>
