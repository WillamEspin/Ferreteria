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
    <VSlider
      label="Cantidad"
      :model-value="config.limit"
      :min="1"
      :max="24"
      thumb-label
      hide-details
      @update:model-value="$emit('update:config', { ...config, limit: $event })"
    />
  </div>
</template>
