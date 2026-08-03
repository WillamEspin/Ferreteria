<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
defineEmits(['update:config'])
</script>

<template>
  <div>
    <VTextField
      label="Título"
      :model-value="config.title"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, title: $event })"
    />
    <VTextField
      label="Placeholder"
      :model-value="config.placeholder"
      hide-details
      @update:model-value="$emit('update:config', { ...config, placeholder: $event })"
    />
  </div>
</template>
