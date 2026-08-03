<template>
  <section class="max-w-7xl mx-auto px-4 py-8">
    <div v-if="config.type === 'circular'" class="flex flex-col items-center">
      <div
        class="relative"
        :style="{ width: '110px', height: '110px' }"
      >
        <svg
          viewBox="0 0 36 36"
          class="w-full h-full -rotate-90"
        >
          <circle
            cx="18"
            cy="18"
            r="15.9155"
            fill="none"
            stroke="#f3f4f6"
            stroke-width="3"
          />
          <circle
            cx="18"
            cy="18"
            r="15.9155"
            fill="none"
            :stroke="color"
            stroke-width="3"
            stroke-linecap="round"
            :stroke-dasharray="`${pct} 100`"
          />
        </svg>
        <span class="absolute inset-0 flex items-center justify-center font-bold text-lg">
          {{ config.value || 0 }}%
        </span>
      </div>
      <span
        v-if="config.label"
        class="mt-2 text-sm text-gray-500"
      >
        {{ config.label }}
      </span>
    </div>
    <div v-else>
      <div
        v-if="config.label"
        class="flex justify-between text-sm mb-1"
      >
        <span class="font-medium text-gray-700">{{ config.label }}</span>
        <span class="text-gray-500">{{ config.value || 0 }}%</span>
      </div>
      <div class="w-full bg-gray-200 rounded-full h-3">
        <div
          class="rounded-full h-3 transition-all"
          :style="{ width: `${pct}%`, background: color }"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{ config: Record<string, any> }>()

const pct = computed(() => Math.min(100, Math.max(0, props.config.value || 0)))

const color = computed(() => {
  const map: Record<string, string> = {
    primary: '#ea580c',
    success: '#16a34a',
    info: '#2563eb',
    warning: '#d97706',
    error: '#dc2626',
  }
  return map[props.config.color] || props.config.color || '#ea580c'
})
</script>
