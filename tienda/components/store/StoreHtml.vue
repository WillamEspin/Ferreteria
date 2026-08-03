<template>
  <section class="max-w-7xl mx-auto px-4 py-8">
    <div v-html="config.content" />
  </section>
</template>

<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>
