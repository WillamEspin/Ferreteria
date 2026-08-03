<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>

<template>
  <div class="d-flex justify-center pa-2">
    <VImg
      :src="config.src || 'https://placehold.co/400x300?text=Imagen'"
      :alt="config.alt || ''"
      :width="config.width || '100%'"
      class="rounded"
    />
  </div>
</template>
