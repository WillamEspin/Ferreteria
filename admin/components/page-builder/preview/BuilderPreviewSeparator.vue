<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>

<template>
  <div
    class="my-2"
    :style="{
      height: `${config.height || 1}px`,
      background: config.color || '#e0e0e0',
    }"
  />
</template>
