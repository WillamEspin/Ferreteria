<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
defineEmits(['update:config'])
</script>

<template>
  <div>
    <VSlider
      label="Valor"
      :model-value="config.value"
      :min="0"
      :max="config.max || 5"
      thumb-label
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, value: $event })"
    />
    <VSlider
      label="Máximo"
      :model-value="config.max"
      :min="1"
      :max="10"
      thumb-label
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, max: $event })"
    />
    <VSelect
      label="Tamaño"
      :model-value="config.size"
      :items="['small', 'medium', 'large']"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, size: $event })"
    />
    <VTextField
      label="Color"
      :model-value="config.color"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, color: $event })"
    />
    <VSwitch
      label="Interactivo"
      :model-value="!config.readonly"
      hide-details
      @update:model-value="$emit('update:config', { ...config, readonly: !$event })"
    />
  </div>
</template>
