<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>

<template>
  <VTimeline
    side="end"
    align="start"
  >
    <VTimelineItem
      v-for="(item, index) in config.items"
      :key="index"
      dot-color="primary"
      size="small"
    >
      <div class="text-body-2 font-weight-medium">
        {{ item.title || `Evento ${index + 1}` }}
      </div>
      <div class="text-caption text-medium-emphasis">
        {{ item.content }}
      </div>
    </VTimelineItem>
  </VTimeline>
</template>
