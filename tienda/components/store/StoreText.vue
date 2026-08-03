<template>
  <section class="max-w-7xl mx-auto px-4 py-8">
    <div class="prose max-w-none" :style="{ textAlign: config.alignment || 'left' }">
      {{ config.content }}
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>
