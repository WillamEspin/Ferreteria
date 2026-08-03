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
    <div class="text-caption text-medium-emphasis">
      {{ config.type === 'featured' ? 'Productos destacados' : 'Últimos productos' }}
      | Límite: {{ config.limit || 12 }}
    </div>
    <VRow class="mt-2">
      <VCol
        v-for="i in Math.min(config.limit || 4, 4)"
        :key="i"
        cols="3"
      >
        <VSkeletonLoader type="image, heading, text" />
      </VCol>
    </VRow>
  </div>
</template>
