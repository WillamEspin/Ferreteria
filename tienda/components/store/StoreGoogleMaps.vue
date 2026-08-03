<template>
  <section class="max-w-7xl mx-auto px-4 py-8">
    <div class="bg-gray-100 rounded-lg overflow-hidden" style="height: 400px">
      <iframe
        width="100%"
        height="100%"
        frameborder="0"
        style="border:0"
        :src="`https://maps.google.com/maps?q=${encodeURIComponent(config.address || 'Ciudad de México')}&z=${config.zoom || 15}&output=embed`"
        allowfullscreen
        loading="lazy"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>
