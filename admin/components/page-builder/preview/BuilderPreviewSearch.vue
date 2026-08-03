<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>

<template>
  <div class="pa-2">
    <VTextField
      :placeholder="config.placeholder || 'Buscar productos...'"
      prepend-inner-icon="ri-search-line"
      density="compact"
      hide-details
    />
  </div>
</template>
