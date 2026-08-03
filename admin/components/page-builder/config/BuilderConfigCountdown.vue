<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
defineEmits(['update:config'])
</script>

<template>
  <div>
    <VTextField
      label="Título"
      :model-value="config.title"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, title: $event })"
    />
    <VTextField
      label="Fecha objetivo"
      type="datetime-local"
      :model-value="config.target_date"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, target_date: $event })"
    />
    <VSwitch
      label="Mostrar días"
      :model-value="config.show_days"
      hide-details
      class="mb-1"
      @update:model-value="$emit('update:config', { ...config, show_days: $event })"
    />
    <VSwitch
      label="Mostrar horas"
      :model-value="config.show_hours"
      hide-details
      class="mb-1"
      @update:model-value="$emit('update:config', { ...config, show_hours: $event })"
    />
    <VSwitch
      label="Mostrar minutos"
      :model-value="config.show_minutes"
      hide-details
      class="mb-1"
      @update:model-value="$emit('update:config', { ...config, show_minutes: $event })"
    />
    <VSwitch
      label="Mostrar segundos"
      :model-value="config.show_seconds"
      hide-details
      @update:model-value="$emit('update:config', { ...config, show_seconds: $event })"
    />
  </div>
</template>
