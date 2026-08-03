<template>
  <section class="max-w-7xl mx-auto px-4 py-4 flex justify-center">
    <div
      class="flex items-center justify-center overflow-hidden bg-orange-100 text-orange-700 font-semibold"
      :style="{
        width: `${config.size || 56}px`,
        height: `${config.size || 56}px`,
        borderRadius: config.shape === 'circle' ? '50%' : config.shape === 'rounded' ? '12px' : '0',
      }"
    >
      <img
        v-if="config.src"
        :src="config.src"
        :alt="config.alt || 'avatar'"
        class="w-full h-full object-cover"
      >
      <span v-else>{{ config.initials || 'AD' }}</span>
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>
