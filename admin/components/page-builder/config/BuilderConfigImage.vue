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
      label="Ancho"
      :model-value="config.width"
      hide-details
      @update:model-value="$emit('update:config', { ...config, width: $event })"
    />
  </div>
</template>
