<template>
  <div :style="{ height: config.height + 'px' }" />
</template>

<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>
