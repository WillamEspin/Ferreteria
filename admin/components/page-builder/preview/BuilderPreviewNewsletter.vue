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
      class="d-flex"
      style="gap: 8px"
    >
      <VTextField
        :placeholder="config.placeholder || 'Tu email'"
        density="compact"
        hide-details
      />
      <VBtn
        color="primary"
        density="compact"
      >
        Suscribirme
      </VBtn>
    </div>
  </div>
</template>
