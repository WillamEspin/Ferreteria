<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
defineEmits(['update:config'])
</script>

<template>
  <div>
    <VTextField
      label="Número de WhatsApp"
      :model-value="config.number"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, number: $event })"
    />
    <VTextField
      label="Mensaje"
      :model-value="config.message"
      hide-details
      @update:model-value="$emit('update:config', { ...config, message: $event })"
    />
  </div>
</template>
