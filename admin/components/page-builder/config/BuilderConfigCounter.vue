<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
defineEmits(['update:config'])
</script>

<template>
  <div>
    <VSlider
      label="Valor inicial"
      :model-value="config.start"
      :min="0"
      :max="100000"
      thumb-label
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, start: $event })"
    />
    <VSlider
      label="Valor final"
      :model-value="config.end"
      :min="0"
      :max="1000000"
      thumb-label
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, end: $event })"
    />
    <VSlider
      label="Duración (ms)"
      :model-value="config.duration"
      :min="500"
      :max="10000"
      :step="500"
      thumb-label
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, duration: $event })"
    />
    <VTextField
      label="Prefijo"
      :model-value="config.prefix"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, prefix: $event })"
    />
    <VTextField
      label="Sufijo"
      :model-value="config.suffix"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, suffix: $event })"
    />
    <VTextField
      label="Etiqueta"
      :model-value="config.label"
      hide-details
      @update:model-value="$emit('update:config', { ...config, label: $event })"
    />
  </div>
</template>
