<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>

<template>
  <div class="pa-2">
    <div
      v-if="config.label"
      class="text-body-2 mb-1"
    >
      {{ config.label }}
    </div>
    <VProgressLinear
      v-if="config.type !== 'circular'"
      :model-value="config.value"
      :color="config.color || 'primary'"
      height="8"
      rounded
    />
    <div
      v-else
      class="d-flex justify-center"
    >
      <VProgressCircular
        :model-value="config.value"
        :color="config.color || 'primary'"
        :size="72"
        :width="8"
      >
        {{ config.value }}%
      </VProgressCircular>
    </div>
  </div>
</template>
