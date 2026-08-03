<template>
  <section class="max-w-7xl mx-auto px-4 py-8">
    <div
      v-if="config.layout === 'carousel'"
      class="relative"
    >
      <div class="overflow-hidden">
        <div
          class="flex transition-transform duration-500"
          :style="{ transform: `translateX(-${current * 100}%)` }"
        >
          <div
            v-for="(item, index) in items"
            :key="index"
            class="min-w-full px-2"
          >
            <TestimonialCard :item="item" />
          </div>
        </div>
      </div>
      <button
        v-if="items.length > 1"
        class="absolute left-0 top-1/2 -translate-y-1/2 bg-white border border-gray-200 rounded-full p-2 shadow hover:bg-gray-50"
        aria-label="Anterior"
        @click="prev"
      >
        <StoreIcon name="chevron-down" class="w-5 h-5 rotate-90" />
      </button>
      <button
        v-if="items.length > 1"
        class="absolute right-0 top-1/2 -translate-y-1/2 bg-white border border-gray-200 rounded-full p-2 shadow hover:bg-gray-50"
        aria-label="Siguiente"
        @click="next"
      >
        <StoreIcon name="chevron-down" class="w-5 h-5 -rotate-90" />
      </button>
    </div>
    <div
      v-else
      class="grid gap-6"
      :class="gridClass"
    >
      <TestimonialCard
        v-for="(item, index) in items"
        :key="index"
        :item="item"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
interface Testimonial {
  name: string
  role: string
  quote: string
  avatar?: string
  rating?: number
}

const props = defineProps<{ config: Record<string, any> }>()

const items = computed(() => (props.config.items || []) as Testimonial[])
const current = ref(0)
let interval: ReturnType<typeof setInterval> | null = null

const gridClass = computed(() => {
  const columns = props.config.columns || 2
  return {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  }[columns] || 'grid-cols-1 md:grid-cols-2'
})

function next() {
  current.value = (current.value + 1) % items.value.length
}

function prev() {
  current.value = (current.value - 1 + items.value.length) % items.value.length
}

onMounted(() => {
  if (props.config.autoplay && items.value.length > 1)
    interval = setInterval(next, 5000)
})

onUnmounted(() => {
  if (interval)
    clearInterval(interval)
})
</script>
