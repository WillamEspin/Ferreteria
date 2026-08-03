<template>
  <section class="max-w-7xl mx-auto px-4 py-12">
    <div
      class="grid gap-8"
      :class="gridClass"
    >
      <div
        v-for="(item, index) in items"
        :key="index"
        class="text-center"
      >
        <div class="w-16 h-16 mx-auto mb-4 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center">
          <StoreIcon :name="item.icon || 'sparkle'" class="w-8 h-8" />
        </div>
        <h3 class="font-semibold text-gray-900">{{ item.title }}</h3>
        <p class="mt-1 text-sm text-gray-500">{{ item.description }}</p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{ config: Record<string, any> }>()

const items = computed(() => props.config.items || [])

const gridClass = computed(() => {
  const columns = props.config.columns || 3
  return {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
    5: 'grid-cols-1 md:grid-cols-3 lg:grid-cols-5',
    6: 'grid-cols-1 md:grid-cols-3 lg:grid-cols-6',
  }[columns] || 'grid-cols-1 md:grid-cols-3'
})
</script>
