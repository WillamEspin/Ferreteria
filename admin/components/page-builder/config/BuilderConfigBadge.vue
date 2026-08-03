<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
defineEmits(['update:config'])
</script>

<template>
  <div>
    <VTextField
      label="Texto de la insignia"
      :model-value="config.text"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, text: $event })"
    />
    <VTextField
      label="Color"
      :model-value="config.color"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, color: $event })"
    />
    <VTextarea
      label="Contenido del elemento"
      :model-value="config.content"
      hide-details
      rows="2"
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, content: $event })"
    />
    <VSelect
      label="Posición"
      :model-value="config.position"
      :items="['top-left', 'top-right', 'bottom-left', 'bottom-right']"
      hide-details
      @update:model-value="$emit('update:config', { ...config, position: $event })"
    />
  </div>
</template>
