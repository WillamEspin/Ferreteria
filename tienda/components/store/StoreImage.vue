<template>
  <section class="max-w-7xl mx-auto px-4 py-8 flex justify-center">
    <img
      :src="config.src || 'https://placehold.co/800x400/e0e0e0/666?text=Imagen'"
      :alt="config.alt || ''"
      :style="{ width: config.width || '100%', maxWidth: '100%' }"
      class="rounded-lg"
    />
  </section>
</template>

<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>
