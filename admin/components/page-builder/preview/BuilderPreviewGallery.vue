<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>

<template>
  <div
    v-if="config.images?.length"
    class="d-flex flex-wrap"
    style="gap: 8px"
  >
    <VImg
      v-for="(image, index) in config.images"
      :key="index"
      :src="image"
      max-width="120"
      max-height="80"
      contain
      class="border rounded"
    />
  </div>
  <div
    v-else
    class="d-flex align-center justify-center text-medium-emphasis"
    style="height: 120px"
  >
    Galería: añade URLs de imagen en configuración
  </div>
</template>
