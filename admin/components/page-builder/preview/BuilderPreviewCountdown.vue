<script setup lang="ts">
const props = defineProps<{ config: Record<string, any> }>()

const target = new Date(props.config.target_date || '2026-12-31T23:59:59').getTime()

const units = computed(() => {
  const diff = Math.max(0, target - Date.now())
  const days = Math.floor(diff / 86400000)
  const hours = Math.floor((diff % 86400000) / 3600000)
  const minutes = Math.floor((diff % 3600000) / 60000)
  const seconds = Math.floor((diff % 60000) / 1000)
  const result: Array<{ label: string; value: number }> = []
  if (props.config.show_days !== false)
    result.push({ label: 'Días', value: days })
  if (props.config.show_hours !== false)
    result.push({ label: 'Horas', value: hours })
  if (props.config.show_minutes !== false)
    result.push({ label: 'Min', value: minutes })
  if (props.config.show_seconds !== false)
    result.push({ label: 'Seg', value: seconds })

  return result
})
</script>

<template>
  <div class="text-center pa-2">
    <div
      v-if="config.title"
      class="text-body-1 font-weight-medium mb-2"
    >
      {{ config.title }}
    </div>
    <div class="d-flex justify-center gap-2">
      <div
        v-for="unit in units"
        :key="unit.label"
        class="pa-3 rounded text-white"
        style="background: rgb(var(--v-theme-primary)); min-width: 64px"
      >
        <div class="text-h5 font-weight-bold">
          {{ unit.value }}
        </div>
        <div class="text-caption">
          {{ unit.label }}
        </div>
      </div>
    </div>
  </div>
</template>
