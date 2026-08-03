<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>

<template>
  <div class="d-flex justify-center pa-2">
    <iframe
      v-if="config.url"
      :src="config.url"
      class="rounded"
      width="100%"
      height="160"
      style="border: 0"
      title="video"
    />
    <div
      v-else
      class="d-flex align-center justify-center text-medium-emphasis"
      style="height: 120px"
    >
      Video: añade una URL en configuración
    </div>
  </div>
</template>
