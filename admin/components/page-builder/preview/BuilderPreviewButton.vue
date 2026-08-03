<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>

<template>
  <div class="d-flex justify-center pa-4">
    <VBtn
      :color="config.variant || 'primary'"
      variant="flat"
    >
      {{ config.text || 'Click aquí' }}
    </VBtn>
  </div>
</template>
