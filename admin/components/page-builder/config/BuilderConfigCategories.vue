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
    <VSelect
      label="Disposición"
      :model-value="config.layout"
      :items="['grid', 'carousel']"
      hide-details
      @update:model-value="$emit('update:config', { ...config, layout: $event })"
    />
  </div>
</template>
