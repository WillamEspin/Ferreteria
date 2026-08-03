<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>

<template>
  <div
    class="text-preview pa-2"
    :style="{ textAlign: config.alignment || 'left' }"
  >
    {{ config.content || 'Texto de ejemplo' }}
  </div>
</template>
