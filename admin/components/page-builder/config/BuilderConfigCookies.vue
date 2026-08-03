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
      label="Texto del botón"
      :model-value="config.accept_text"
      hide-details
      @update:model-value="$emit('update:config', { ...config, accept_text: $event })"
    />
  </div>
</template>
