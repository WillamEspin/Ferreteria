<template>
  <section class="max-w-7xl mx-auto px-4 py-8 text-center">
    <h2
      v-if="config.title"
      class="text-2xl font-bold mb-6"
    >
      {{ config.title }}
    </h2>
    <div class="flex justify-center gap-3">
      <div
        v-for="unit in units"
        :key="unit.label"
        class="bg-orange-600 text-white rounded-xl px-5 py-4 min-w-[72px]"
      >
        <div class="text-3xl md:text-4xl font-bold">{{ unit.value }}</div>
        <div class="text-xs mt-1 uppercase tracking-wider">{{ unit.label }}</div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{ config: Record<string, any> }>()

const remaining = ref(0)
let timer: ReturnType<typeof setInterval> | null = null

const units = computed(() => {
  const ms = Math.max(0, remaining.value)
  const days = Math.floor(ms / 86400000)
  const hours = Math.floor((ms % 86400000) / 3600000)
  const minutes = Math.floor((ms % 3600000) / 60000)
  const seconds = Math.floor((ms % 60000) / 1000)
  const pad = (n: number) => String(n).padStart(2, '0')
  const result: Array<{ label: string, value: string }> = []
  if (props.config.show_days !== false)
    result.push({ label: 'Días', value: String(days) })
  if (props.config.show_hours !== false)
    result.push({ label: 'Horas', value: pad(hours) })
  if (props.config.show_minutes !== false)
    result.push({ label: 'Min', value: pad(minutes) })
  if (props.config.show_seconds !== false)
    result.push({ label: 'Seg', value: pad(seconds) })
  return result
})

onMounted(() => {
  const target = new Date(props.config.target_date || '2026-12-31T23:59:59').getTime()
  const update = () => {
    remaining.value = target - Date.now()
  }
  update()
  timer = setInterval(update, 1000)
})

onUnmounted(() => {
  if (timer)
    clearInterval(timer)
})
</script>
