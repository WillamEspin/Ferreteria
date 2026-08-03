<template>
  <section class="max-w-7xl mx-auto px-4 py-8 flex justify-center">
    <nav class="flex items-center gap-1">
      <button
        class="px-3 py-1.5 rounded-lg text-sm transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        :class="page === 1 ? 'text-gray-300' : 'text-gray-600 hover:bg-gray-100'"
        :disabled="page === 1"
        aria-label="Anterior"
        @click="page = page - 1"
      >
        ‹
      </button>
      <button
        v-for="p in visiblePages"
        :key="p"
        class="px-3 py-1.5 rounded-lg text-sm transition-colors"
        :class="p === page
          ? 'bg-orange-600 text-white'
          : 'text-gray-600 hover:bg-gray-100'"
        @click="page = p"
      >
        {{ p }}
      </button>
      <button
        class="px-3 py-1.5 rounded-lg text-sm transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        :class="page === total ? 'text-gray-300' : 'text-gray-600 hover:bg-gray-100'"
        :disabled="page === total"
        aria-label="Siguiente"
        @click="page = page + 1"
      >
        ›
      </button>
    </nav>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{ config: Record<string, any> }>()

const page = ref(props.config.current || 1)

const total = computed(() => Math.max(1, Math.ceil((props.config.total || 0) / (props.config.page_size || 10))))

const visiblePages = computed(() => {
  const range: number[] = []
  const start = Math.max(1, page.value - 2)
  const end = Math.min(total.value, start + 4)
  for (let i = start; i <= end; i++)
    range.push(i)
  return range
})
</script>
