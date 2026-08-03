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
      :max="100"
      thumb-label
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, value: $event })"
    />
    <VTextField
      label="Etiqueta"
      :model-value="config.label"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, label: $event })"
    />
    <VTextField
      label="Color"
      :model-value="config.color"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, color: $event })"
    />
    <VSelect
      label="Tipo"
      :model-value="config.type"
      :items="['linear', 'circular']"
      hide-details
      @update:model-value="$emit('update:config', { ...config, type: $event })"
    />
  </div>
</template>
