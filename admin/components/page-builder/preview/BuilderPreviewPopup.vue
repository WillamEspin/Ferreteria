<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>

<template>
  <div class="pa-2">
    <VDialog
      :model-value="false"
      max-width="400"
    >
      <VCard class="text-center pa-6">
        <div class="text-h6">
          {{ config.title || 'Popup' }}
        </div>
        <div class="text-body-2 mt-1">
          {{ config.content || 'Contenido del popup' }}
        </div>
      </VCard>
    </VDialog>
    <VAlert
      type="info"
      variant="tonal"
      density="compact"
    >
      Popup: aparece tras {{ (config.delay || 3000) / 1000 }}s
    </VAlert>
  </div>
</template>
