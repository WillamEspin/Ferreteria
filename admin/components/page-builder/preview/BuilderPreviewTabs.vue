<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>

<template>
  <VTabs :align-tabs="config.alignment || 'start'">
    <VTab
      v-for="(tab, index) in config.tabs"
      :key="index"
    >
      {{ tab.label || `Pestaña ${index + 1}` }}
    </VTab>
  </VTabs>
  <div
    v-if="config.tabs?.[0]"
    class="pa-2 text-body-2"
  >
    {{ config.tabs[0].content }}
  </div>
</template>
