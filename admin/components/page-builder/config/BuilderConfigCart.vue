<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
defineEmits(['update:config'])
</script>

<template>
  <div>
    <VTextField
      label="Título del carrito"
      :model-value="config.title"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, title: $event })"
    />
    <VSwitch
      label="Mostrar contador"
      :model-value="config.show_count"
      hide-details
      @update:model-value="$emit('update:config', { ...config, show_count: $event })"
    />
  </div>
</template>
