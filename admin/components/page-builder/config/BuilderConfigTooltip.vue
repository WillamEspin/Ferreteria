<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
defineEmits(['update:config'])
</script>

<template>
  <div>
    <VTextField
      label="Texto del gatillo"
      :model-value="config.text"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, text: $event })"
    />
    <VTextarea
      label="Contenido del tooltip"
      :model-value="config.content"
      hide-details
      rows="2"
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, content: $event })"
    />
    <VSelect
      label="Posición"
      :model-value="config.position"
      :items="['top', 'bottom', 'left', 'right']"
      hide-details
      @update:model-value="$emit('update:config', { ...config, position: $event })"
    />
  </div>
</template>
