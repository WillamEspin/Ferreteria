<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>

<template>
  <div class="pa-2">
    <div
      v-if="config.title"
      class="text-body-1 font-weight-medium mb-2"
    >
      {{ config.title }}
    </div>
    <div
      class="d-flex flex-wrap"
      style="gap: 8px"
    >
      <div
        v-for="index in Math.min(config.limit || 6, 4)"
        :key="index"
        class="border rounded pa-2 flex-grow-1"
        style="min-width: 110px"
      >
        <div
          class="bg-grey-lighten-3 rounded mb-1"
          style="height: 50px"
        />
        <div class="text-caption font-weight-medium">
          Noticia {{ index }}
        </div>
        <div class="text-caption text-medium-emphasis">
          Fecha
        </div>
      </div>
    </div>
  </div>
</template>
