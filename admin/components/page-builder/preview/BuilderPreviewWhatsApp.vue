<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>

<template>
  <div class="d-flex justify-center pa-2">
    <VBtn
      color="success"
      variant="tonal"
      prepend-icon="ri-whatsapp-line"
    >
      {{ config.message || 'Hola!' }}
    </VBtn>
  </div>
</template>
