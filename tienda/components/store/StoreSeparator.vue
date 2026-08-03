<template>
  <div class="max-w-7xl mx-auto px-4 py-4">
    <hr :style="{ height: config.height + 'px', background: config.color || '#e0e0e0', border: 'none' }" />
  </div>
</template>

<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>
