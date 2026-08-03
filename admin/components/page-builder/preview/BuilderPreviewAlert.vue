<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>

<template>
  <VAlert
    :type="config.type || 'info'"
    variant="tonal"
    :dismissible="config.dismissible"
    :title="config.title || undefined"
  >
    {{ config.message || 'Mensaje de alerta' }}
  </VAlert>
</template>
