<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
defineEmits(['update:config'])
</script>

<template>
  <div>
    <VTextField
      label="Mensaje"
      :model-value="config.message"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, message: $event })"
    />
    <VTextField
      label="Color"
      :model-value="config.color"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, color: $event })"
    />
    <VSelect
      label="Posición"
      :model-value="config.position"
      :items="['top', 'bottom', 'top-left', 'top-right', 'bottom-left', 'bottom-right']"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, position: $event })"
    />
    <VTextField
      label="Duración (ms)"
      type="number"
      :model-value="config.duration"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, duration: Number($event) || 4000 })"
    />
    <VTextField
      label="Texto de acción"
      :model-value="config.action_text"
      hide-details
      @update:model-value="$emit('update:config', { ...config, action_text: $event })"
    />
  </div>
</template>
