<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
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
      label="Cantidad de ofertas"
      type="number"
      :model-value="config.limit"
      hide-details
      density="compact"
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, limit: Number($event) || 4 })"
    />
    <p class="text-caption text-medium-emphasis mb-2">
      Se muestran automáticamente los productos con precio de oferta (<code>/products/on-sale</code>).
    </p>
  </div>
</template>
