<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>

<template>
  <div class="pa-4">
    <div
      v-if="config.title"
      class="text-h6 mb-2"
    >
      {{ config.title }}
    </div>
    <div class="d-flex ga-4">
      <VSkeletonLoader
        v-for="i in 5"
        :key="i"
        type="image"
        width="120"
        height="60"
      />
    </div>
  </div>
</template>
