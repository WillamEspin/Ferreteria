<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>

<template>
  <div
    class="d-flex flex-wrap justify-center"
    style="gap: 12px"
  >
    <div
      v-for="(item, index) in config.items"
      :key="index"
      class="d-flex align-center justify-center pa-3 border rounded"
      style="min-width: 100px"
    >
      <VImg
        v-if="item.url"
        :src="item.url"
        max-width="100"
        max-height="40"
        contain
      />
      <span
        v-else
        class="text-body-2 text-medium-emphasis"
      >
        {{ item.name || `Logo ${index + 1}` }}
      </span>
    </div>
  </div>
</template>
