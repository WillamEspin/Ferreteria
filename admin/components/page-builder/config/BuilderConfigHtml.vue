<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
defineEmits(['update:config'])
</script>

<template>
  <VTextarea
    label="Contenido HTML"
    :model-value="config.content"
    hide-details
    rows="6"
    @update:model-value="$emit('update:config', { ...config, content: $event })"
  />
</template>
