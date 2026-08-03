<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>

<template>
  <div class="d-flex align-center text-caption text-medium-emphasis pa-2">
    <VIcon
      size="small"
      class="me-1"
    >
      ri-home-4-line
    </VIcon>
    <span>{{ config.home_text || 'Inicio' }}</span>
    <VIcon
      size="small"
      class="mx-1"
    >
      ri-arrow-right-s-line
    </VIcon>
    <span>Página actual</span>
  </div>
</template>
