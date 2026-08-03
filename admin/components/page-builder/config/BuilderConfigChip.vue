<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
defineEmits(['update:config'])
</script>

<template>
  <div>
    <VTextField
      label="Texto"
      :model-value="config.text"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, text: $event })"
    />
    <VTextField
      label="Color"
      :model-value="config.color"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, color: $event })"
    />
    <VTextField
      label="Icono"
      :model-value="config.icon"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, icon: $event })"
    />
    <VSwitch
      label="Cerrable"
      :model-value="config.closable"
      hide-details
      @update:model-value="$emit('update:config', { ...config, closable: $event })"
    />
  </div>
</template>
