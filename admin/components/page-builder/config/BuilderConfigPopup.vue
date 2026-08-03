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
    <VTextarea
      label="Contenido"
      :model-value="config.content"
      hide-details
      rows="3"
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, content: $event })"
    />
    <VSlider
      label="Retardo (ms)"
      :model-value="config.delay"
      :min="0"
      :max="10000"
      :step="500"
      thumb-label
      hide-details
      @update:model-value="$emit('update:config', { ...config, delay: $event })"
    />
  </div>
</template>
