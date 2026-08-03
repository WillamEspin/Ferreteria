<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
defineEmits(['update:config'])
</script>

<template>
  <VTextField
    label="Placeholder"
    :model-value="config.placeholder"
    hide-details
    @update:model-value="$emit('update:config', { ...config, placeholder: $event })"
  />
</template>
