<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>

<template>
  <div class="d-flex justify-center pa-2">
    <VAvatar
      :size="config.size || 56"
      :rounded="config.shape === 'rounded' ? 'md' : config.shape === 'square' ? 0 : 'circle'"
      color="primary"
      variant="tonal"
    >
      <VImg
        v-if="config.src"
        :src="config.src"
        :alt="config.alt || 'avatar'"
      />
      <span v-else>{{ config.initials || 'AD' }}</span>
    </VAvatar>
  </div>
</template>
