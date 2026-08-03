<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>

<template>
  <div
    class="my-1"
    :style="{ height: `${config.height || 20}px` }"
  />
</template>
