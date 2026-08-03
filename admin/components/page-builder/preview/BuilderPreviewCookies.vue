<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>

<template>
  <div class="pa-2">
    <VAlert
      type="warning"
      variant="tonal"
      density="compact"
      dismissible
    >
      {{ config.message || 'Este sitio usa cookies' }}
      <template #actions>
        <VBtn
          size="small"
          color="primary"
        >
          {{ config.accept_text || 'Aceptar' }}
        </VBtn>
      </template>
    </VAlert>
  </div>
</template>
