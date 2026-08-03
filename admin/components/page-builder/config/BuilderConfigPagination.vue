<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
defineEmits(['update:config'])
</script>

<template>
  <div>
    <VSlider
      label="Total de elementos"
      :model-value="config.total"
      :min="1"
      :max="500"
      thumb-label
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, total: $event })"
    />
    <VSlider
      label="Página actual"
      :model-value="config.current"
      :min="1"
      :max="Math.max(1, Math.ceil((config.total || 1) / (config.page_size || 10)))"
      thumb-label
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, current: $event })"
    />
    <VSlider
      label="Por página"
      :model-value="config.page_size"
      :min="5"
      :max="50"
      :step="5"
      thumb-label
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, page_size: $event })"
    />
    <VSelect
      label="Tamaño"
      :model-value="config.size"
      :items="['small', 'default', 'large']"
      hide-details
      @update:model-value="$emit('update:config', { ...config, size: $event })"
    />
  </div>
</template>
