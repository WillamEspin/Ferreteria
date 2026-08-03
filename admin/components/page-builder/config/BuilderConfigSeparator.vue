<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
defineEmits(['update:config'])
</script>

<template>
  <div>
    <VSlider
      label="Grosor (px)"
      :model-value="config.height"
      :min="1"
      :max="10"
      thumb-label
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, height: $event })"
    />
    <VTextField
      label="Color"
      :model-value="config.color"
      hide-details
      @update:model-value="$emit('update:config', { ...config, color: $event })"
    />
  </div>
</template>
