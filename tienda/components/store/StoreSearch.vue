<template>
  <section class="max-w-2xl mx-auto px-4 py-8">
    <div class="relative">
      <input
        v-model="query"
        type="text"
        :placeholder="config.placeholder || 'Buscar productos...'"
        class="w-full px-6 py-4 pr-12 text-lg border-2 border-gray-200 rounded-xl focus:border-orange-600 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
        @input="onInput"
        @keyup.enter="search"
        @focus="showResults = true"
      />

      <button
        class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-orange-600"
        @click="search"
      >
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
      </button>

      <div
        v-if="showResults && (results.length || searching)"
        class="absolute z-20 mt-2 w-full bg-white rounded-xl shadow-lg border overflow-hidden"
      >
        <div v-if="searching" class="px-4 py-3 text-sm text-gray-500">
          <span class="inline-block w-4 h-4 border-2 border-orange-600 border-t-transparent rounded-full animate-spin mr-2 align-middle" />
          Buscando...
        </div>
        <template v-else>
          <NuxtLink
            v-for="result in results"
            :key="result.id"
            :to="`/products/${result.slug}`"
            class="flex items-center gap-3 px-4 py-3 hover:bg-orange-50 transition-colors"
            @click="showResults = false"
          >
            <img
              :src="result.images?.[0]?.url || 'https://placehold.co/60x60/e0e0e0/666'"
              :alt="result.name"
              class="w-10 h-10 object-cover rounded"
            />
            <div class="flex-1 min-w-0">
              <p class="text-sm font-medium truncate">{{ result.name }}</p>
              <p class="text-xs text-gray-500">
                $ {{ formatPrice(result.sale_price || result.price) }}
              </p>
            </div>
          </NuxtLink>
          <div v-if="!results.length && query" class="px-4 py-3 text-sm text-gray-500">
            Sin resultados para "{{ query }}".
          </div>
        </template>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{ config: Record<string, any> }>()
const router = useRouter()
const api = useApi()

const query = ref('')
const results = ref<any[]>([])
const searching = ref(false)
const showResults = ref(false)

let debounceTimer: ReturnType<typeof setTimeout> | null = null

function formatPrice(price: number) {
  return (price || 0).toLocaleString('es-MX', { minimumFractionDigits: 2 })
}

function search() {
  if (query.value.trim()) {
    showResults.value = false
    router.push(`/products?search=${encodeURIComponent(query.value.trim())}`)
  }
}

function onInput() {
  if (debounceTimer) clearTimeout(debounceTimer)
  const term = query.value.trim()
  if (term.length < 2) {
    results.value = []
    return
  }
  searching.value = true
  debounceTimer = setTimeout(async () => {
    try {
      const { data } = await api.get('/products/search', {
        params: { q: term, per_page: props.config.limit || 6 },
      })
      results.value = data.data || []
    } catch {
      results.value = []
    } finally {
      searching.value = false
    }
  }, 300)
}
</script>
