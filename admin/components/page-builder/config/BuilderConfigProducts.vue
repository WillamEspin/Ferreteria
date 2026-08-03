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
      label="Tipo de productos"
      :model-value="config.type"
      :items="[
        { title: 'Destacados', value: 'featured' },
        { title: 'Más recientes', value: 'recent' },
        { title: 'En oferta', value: 'on-sale' },
        { title: 'Todos', value: 'all' },
      ]"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, type: $event })"
    />
    <VSlider
      label="Cantidad a mostrar"
      :model-value="config.limit || 12"
      :min="4"
      :max="48"
      :step="4"
      thumb-label
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, limit: $event })"
    />
    <VSelect
      label="Layout"
      :model-value="config.layout"
      :items="['grid', 'list', 'carousel']"
      hide-details
      @update:model-value="$emit('update:config', { ...config, layout: $event })"
    />
  </div>
</template>
