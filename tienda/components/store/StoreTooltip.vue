<template>
  <section class="max-w-7xl mx-auto px-4 py-8 flex justify-center">
    <div class="relative inline-block group">
      <button class="px-5 py-2.5 rounded-lg text-white font-medium bg-orange-600 hover:bg-orange-700 transition-colors">
        {{ config.text || 'Pasa el cursor' }}
      </button>
      <div
        class="absolute z-20 whitespace-nowrap rounded-lg bg-gray-900 text-white text-sm px-3 py-2 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
        :class="tooltipPosition"
      >
        {{ config.content || 'Contenido del tooltip' }}
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{ config: Record<string, any> }>()

const tooltipPosition = computed(() => {
  const map: Record<string, string> = {
    top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 -translate-y-1/2 mr-2',
    right: 'left-full top-1/2 -translate-y-1/2 ml-2',
  }
  return map[props.config.position] || map.top
})
</script>
