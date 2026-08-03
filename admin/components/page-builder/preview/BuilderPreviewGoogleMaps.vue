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
      class="d-flex align-center justify-center text-medium-emphasis border rounded"
      :style="{ height: `${Math.min(config.height || 400, 300)}px` }"
    >
      <VIcon
        class="me-2"
        color="error"
      >
        ri-map-pin-2-line
      </VIcon>
      Mapa: {{ config.address || 'Ingresa una dirección' }}
    </div>
  </div>
</template>
