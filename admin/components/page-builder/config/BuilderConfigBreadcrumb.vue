<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
defineEmits(['update:config'])
</script>

<template>
  <VTextField
    label="Texto de inicio"
    :model-value="config.home_text"
    hide-details
    @update:model-value="$emit('update:config', { ...config, home_text: $event })"
  />
</template>
