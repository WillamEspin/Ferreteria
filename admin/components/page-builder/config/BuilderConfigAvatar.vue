<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
defineEmits(['update:config'])
</script>

<template>
  <div>
    <VTextField
      label="URL de imagen"
      :model-value="config.src"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, src: $event })"
    />
    <VTextField
      label="Texto alternativo"
      :model-value="config.alt"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, alt: $event })"
    />
    <VTextField
      label="Iniciales (sin imagen)"
      :model-value="config.initials"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, initials: $event })"
    />
    <VSlider
      label="Tamaño"
      :model-value="config.size"
      :min="24"
      :max="160"
      thumb-label
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, size: $event })"
    />
    <VSelect
      label="Forma"
      :model-value="config.shape"
      :items="['circle', 'square', 'rounded']"
      hide-details
      @update:model-value="$emit('update:config', { ...config, shape: $event })"
    />
  </div>
</template>
