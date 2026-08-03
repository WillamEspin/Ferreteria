<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>

<template>
  <div class="pa-2">
    <div
      v-if="config.title"
      class="text-body-1 font-weight-medium mb-2"
    >
      {{ config.title }}
    </div>
    <div
      class="d-flex flex-wrap"
      style="gap: 8px"
    >
      <VCard
        v-for="index in Math.min(config.limit || 4, 4)"
        :key="index"
        class="text-center pa-3 flex-grow-1"
        style="min-width: 130px"
        variant="outlined"
      >
        <VIcon
          color="error"
          size="32"
        >
          ri-discount-percent-line
        </VIcon>
        <div class="text-body-2 font-weight-medium">
          Oferta {{ index }}
        </div>
        <div class="text-caption text-medium-emphasis">
          Producto en descuento
        </div>
      </VCard>
    </div>
    <div class="text-caption text-medium-emphasis mt-2">
      Se cargan automáticamente los productos con oferta ({{ config.limit || 4 }}).
    </div>
  </div>
</template>
