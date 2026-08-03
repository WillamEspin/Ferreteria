<template>
  <section class="max-w-7xl mx-auto px-4 py-4">
    <div
      class="relative inline-block"
      :class="positionClass"
    >
      <div class="bg-gray-100 rounded-lg flex items-center justify-center px-4 py-6 min-w-[96px]">
        <span class="text-sm text-gray-600 text-center">{{ config.content || 'Contenido' }}</span>
      </div>
      <span
        class="absolute inline-flex items-center justify-center rounded-full px-2 py-0.5 text-xs font-medium text-white"
        :class="positionClass"
      >
        {{ config.text || 'Nuevo' }}
      </span>
    </div>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{ config: Record<string, any> }>()

const positionClass = computed(() => {
  const position = props.config.position || 'top-right'
  const map: Record<string, string> = {
    'top-left': 'top-0 left-0 -translate-x-1/2 -translate-y-1/2',
    'top-right': 'top-0 right-0 translate-x-1/2 -translate-y-1/2',
    'bottom-left': 'bottom-0 left-0 -translate-x-1/2 translate-y-1/2',
    'bottom-right': 'bottom-0 right-0 translate-x-1/2 translate-y-1/2',
  }
  return map[position] || map['top-right']
})
</script>
