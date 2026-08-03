<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>

<template>
  <div
    class="banner-preview d-flex align-center justify-center"
    :style="{ background: config.image ? `url(${config.image}) center/cover` : '#f5f5f5', minHeight: '200px' }"
  >
    <div class="text-center pa-4">
      <div
        v-if="config.title"
        class="text-h5 font-weight-bold"
      >
        {{ config.title }}
      </div>
      <div
        v-if="config.subtitle"
        class="text-body-1"
      >
        {{ config.subtitle }}
      </div>
    </div>
  </div>
</template>
