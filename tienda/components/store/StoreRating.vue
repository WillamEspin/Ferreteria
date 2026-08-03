<template>
  <section class="max-w-7xl mx-auto px-4 py-8 flex justify-center">
    <div class="flex items-center gap-0.5">
      <button
        v-for="star in max"
        :key="star"
        type="button"
        :disabled="readonly"
        :aria-label="`${star} estrellas`"
        @click="setRating(star)"
      >
        <svg
          viewBox="0 0 24 24"
          class="transition-colors"
          :class="sizeClass"
          :fill="star <= value ? color : 'none'"
          :stroke="star <= value ? color : '#d1d5db'"
          stroke-width="1.5"
          stroke-linejoin="round"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z" />
        </svg>
      </button>
    </div>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{ config: Record<string, any> }>()

const value = ref(props.config.value || 0)
const max = computed(() => props.config.max || 5)
const readonly = computed(() => props.config.readonly !== false)

const sizeClass = computed(() => {
  const size = props.config.size || 'medium'
  return {
    small: 'w-4 h-4',
    medium: 'w-6 h-6',
    large: 'w-8 h-8',
  }[size] || 'w-6 h-6'
})

function setRating(star: number) {
  if (!readonly.value)
    value.value = star
}

const color = computed(() => {
  const map: Record<string, string> = {
    amber: '#f59e0b',
    orange: '#f97316',
    red: '#ef4444',
    yellow: '#eab308',
    green: '#22c55e',
    blue: '#3b82f6',
  }
  return map[props.config.color] || props.config.color || '#f59e0b'
})
</script>
