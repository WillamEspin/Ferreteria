<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>

<template>
  <div class="d-flex justify-center pa-2">
    <div class="d-flex gap-2">
      <VBtn
        v-for="network in config.networks || ['facebook', 'instagram', 'twitter']"
        :key="network"
        icon
        size="small"
        variant="tonal"
      >
        <VIcon>ri-{{ network }}-line</VIcon>
      </VBtn>
    </div>
  </div>
</template>
