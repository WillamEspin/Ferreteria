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
      label="Dirección"
      :model-value="config.address"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, address: $event })"
    />
    <VSlider
      label="Zoom"
      :model-value="config.zoom"
      :min="3"
      :max="20"
      thumb-label
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, zoom: $event })"
    />
    <VSlider
      label="Altura (px)"
      :model-value="config.height"
      :min="200"
      :max="800"
      :step="50"
      thumb-label
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, height: $event })"
    />
    <VSwitch
      label="Mostrar acciones"
      :model-value="config.show_actions"
      hide-details
      @update:model-value="$emit('update:config', { ...config, show_actions: $event })"
    />
  </div>
</template>
