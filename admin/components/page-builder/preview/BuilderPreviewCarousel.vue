<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>

<template>
  <div
    v-if="config.source === 'custom' && config.items?.length"
    class="d-flex"
    style="gap: 8px; overflow-x: auto"
  >
    <div
      v-for="(item, index) in config.items.slice(0, 4)"
      :key="index"
      class="border rounded pa-3 text-center"
      style="min-width: 110px"
    >
      <VImg
        v-if="item.image"
        :src="item.image"
        max-height="60"
        contain
      />
      <VIcon
        v-else
        size="32"
        color="primary"
      >
        ri-image-line
      </VIcon>
      <div class="text-caption mt-1">
        {{ item.title || `Ítem ${index + 1}` }}
      </div>
    </div>
  </div>
  <div
    v-else
    class="d-flex flex-wrap"
    style="gap: 8px"
  >
    <div
      v-for="index in 4"
      :key="index"
      class="border rounded pa-3 text-center flex-grow-1"
      style="min-width: 110px"
    >
      <VIcon
        size="32"
        color="primary"
      >
        ri-image-line
      </VIcon>
      <div class="text-caption mt-1">
        {{ config.source === 'featured' ? 'Destacado' : 'Oferta' }} {{ index }}
      </div>
    </div>
  </div>
  <div class="text-caption text-medium-emphasis mt-1">
    {{
      config.source === 'custom'
        ? 'Carrusel personalizado'
        : `Carga automática (${config.source === 'featured' ? 'destacados' : 'ofertas'}, ${config.limit || 8} items)`
    }}
  </div>
</template>
