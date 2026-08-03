<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>

<template>
  <div
    class="d-flex flex-wrap"
    style="gap: 12px"
  >
    <div
      v-for="(item, index) in config.items"
      :key="index"
      class="text-center flex-grow-1"
      style="min-width: 120px"
    >
      <VAvatar
        color="primary"
        variant="tonal"
        size="48"
        class="mb-1"
      >
        <VIcon>ri-{{ item.icon || 'sparkling-line' }}</VIcon>
      </VAvatar>
      <div class="text-body-2 font-weight-medium">
        {{ item.title }}
      </div>
      <div class="text-caption text-medium-emphasis">
        {{ item.description }}
      </div>
    </div>
  </div>
</template>
