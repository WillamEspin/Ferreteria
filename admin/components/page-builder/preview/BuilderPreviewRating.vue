<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>

<template>
  <div class="d-flex justify-center pa-2">
    <div class="d-flex align-center">
      <VIcon
        v-for="star in config.max || 5"
        :key="star"
        :size="config.size === 'large' ? 28 : config.size === 'small' ? 18 : 22"
        :color="star <= (config.value || 0) ? config.color || 'amber' : 'grey-lighten-1'"
      >
        {{ star <= (config.value || 0) ? 'ri-star-fill' : 'ri-star-line' }}
      </VIcon>
    </div>
  </div>
</template>
