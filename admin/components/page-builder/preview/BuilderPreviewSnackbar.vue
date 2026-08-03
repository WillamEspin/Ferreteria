<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>

<template>
  <div class="pa-2">
    <VAlert
      type="info"
      variant="outlined"
      density="compact"
    >
      {{ config.message || 'Notificación' }} · se muestra {{ config.position || 'abajo' }} durante
      {{ (config.duration || 4000) / 1000 }}s
    </VAlert>
  </div>
</template>
