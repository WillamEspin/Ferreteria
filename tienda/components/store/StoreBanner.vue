<template>
  <div
    class="relative flex items-center justify-center overflow-hidden"
    :style="{ background: `url(${config.image}) center/cover no-repeat`, minHeight: '300px' }"
  >
    <div class="absolute inset-0 bg-black/40" />
    <div class="relative z-10 text-center text-white py-16 px-4">
      <h2 v-if="config.title" class="text-3xl md:text-5xl font-bold mb-4">{{ config.title }}</h2>
      <p v-if="config.subtitle" class="text-lg md:text-xl mb-6">{{ config.subtitle }}</p>
      <NuxtLink
        v-if="config.link"
        :to="config.link"
        class="inline-block bg-orange-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-orange-700 transition-colors"
      >
        Ver más
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>
