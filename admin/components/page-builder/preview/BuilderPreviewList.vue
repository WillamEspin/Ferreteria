<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>

<template>
  <div class="pa-2">
    <component
      :is="config.ordered ? 'v-list' : 'ul'"
      :dense="config.dense"
    >
      <li
        v-for="(item, index) in config.items"
        :key="index"
        class="d-flex align-center py-1"
        :class="config.divided && index < config.items.length - 1 ? 'border-bottom' : ''"
      >
        <VIcon
          v-if="!config.ordered && item.icon"
          size="small"
          class="me-2"
          color="primary"
        >
          ri-{{ item.icon }}
        </VIcon>
        <span>{{ item.text || `Elemento ${index + 1}` }}</span>
      </li>
    </component>
  </div>
</template>
