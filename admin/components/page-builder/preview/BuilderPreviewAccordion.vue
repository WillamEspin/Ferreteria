<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>

<template>
  <VExpansionPanels
    :multiple="config.multiple"
    variant="accordion"
  >
    <VExpansionPanel
      v-for="(item, index) in config.items"
      :key="index"
    >
      <VExpansionPanelTitle>{{ item.title || `Ítem ${index + 1}` }}</VExpansionPanelTitle>
      <VExpansionPanelText>{{ item.content }}</VExpansionPanelText>
    </VExpansionPanel>
  </VExpansionPanels>
</template>
