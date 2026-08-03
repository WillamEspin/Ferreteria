<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>

<template>
  <div class="d-flex justify-center pa-2">
    <VPagination
      :model-value="config.current || 1"
      :length="Math.max(1, Math.ceil((config.total || 0) / (config.page_size || 10)))"
      :total-visible="5"
      :size="config.size === 'large' ? 'x-large' : config.size === 'small' ? 'small' : undefined"
      color="primary"
    />
  </div>
</template>
