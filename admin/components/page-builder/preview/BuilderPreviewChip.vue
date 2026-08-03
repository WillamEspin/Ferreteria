<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>

<template>
  <div class="d-flex justify-center pa-2">
    <VChip
      :color="config.color || 'primary'"
      :closable="config.closable"
    >
      <VIcon
        v-if="config.icon"
        start
      >
        ri-{{ config.icon }}
      </VIcon>
      {{ config.text || 'Etiqueta' }}
    </VChip>
  </div>
</template>
