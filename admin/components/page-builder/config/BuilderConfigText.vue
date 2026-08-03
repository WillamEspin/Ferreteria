<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
defineEmits(['update:config'])
</script>

<template>
  <div>
    <VTextarea
      label="Contenido"
      :model-value="config.content"
      hide-details
      rows="4"
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, content: $event })"
    />
    <VSelect
      label="Alineación"
      :model-value="config.alignment"
      :items="['left', 'center', 'right']"
      hide-details
      @update:model-value="$emit('update:config', { ...config, alignment: $event })"
    />
  </div>
</template>
