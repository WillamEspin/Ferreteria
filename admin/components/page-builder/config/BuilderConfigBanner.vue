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
      label="Subtítulo"
      :model-value="config.subtitle"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, subtitle: $event })"
    />
    <VTextField
      label="URL de imagen"
      :model-value="config.image"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, image: $event })"
    />
    <VTextField
      label="Enlace"
      :model-value="config.link"
      hide-details
      @update:model-value="$emit('update:config', { ...config, link: $event })"
    />
  </div>
</template>
