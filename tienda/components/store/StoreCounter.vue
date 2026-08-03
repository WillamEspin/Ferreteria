<template>
  <section class="max-w-7xl mx-auto px-4 py-8 text-center">
    <div
      class="text-4xl md:text-5xl font-bold text-orange-600"
      :aria-label="label"
    >
      {{ config.prefix || '' }}<span ref="display">{{ config.start || 0 }}</span>{{ config.suffix || '' }}
    </div>
    <div
      v-if="config.label"
      class="mt-2 text-gray-500"
    >
      {{ config.label }}
    </div>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{ config: Record<string, any> }>()

const display = ref<HTMLElement | null>(null)

const label = computed(() => `${props.config.prefix || ''}${props.config.end || 0}${props.config.suffix || ''} ${props.config.label || ''}`)

onMounted(() => {
  const start = Number(props.config.start || 0)
  const end = Number(props.config.end || 0)
  const duration = Number(props.config.duration || 2000)
  const startTime = performance.now()
  const tick = (now: number) => {
    const progress = Math.min(1, (now - startTime) / duration)
    const eased = 1 - Math.pow(1 - progress, 3)
    const current = Math.round(start + (end - start) * eased)
    if (display.value)
      display.value.textContent = String(current)
    if (progress < 1)
      requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
})
</script>
