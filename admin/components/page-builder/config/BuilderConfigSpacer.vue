<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
defineEmits(['update:config'])
</script>

<template>
  <VSlider
    label="Altura (px)"
    :model-value="config.height"
    :min="4"
    :max="200"
    :step="4"
    thumb-label
    hide-details
    @update:model-value="$emit('update:config', { ...config, height: $event })"
  />
</template>
