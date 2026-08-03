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
    <div class="d-flex ga-2">
      <VSkeletonLoader
        v-for="i in 4"
        :key="i"
        type="image, heading"
        width="150"
      />
    </div>
  </div>
</template>
