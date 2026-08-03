<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>

<template>
  <div class="text-center pa-2">
    <div
      class="font-weight-bold"
      :style="{ fontSize: '28px', color: 'rgb(var(--v-theme-primary))' }"
    >
      {{ config.prefix || '' }}{{ config.end ?? 1000 }}{{ config.suffix || '' }}
    </div>
    <div
      v-if="config.label"
      class="text-body-2 text-medium-emphasis"
    >
      {{ config.label }}
    </div>
  </div>
</template>
