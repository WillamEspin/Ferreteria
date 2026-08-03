<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>

<template>
  <div
    class="pa-2"
    v-html="config.content || '<em>HTML personalizado</em>'"
  />
</template>
