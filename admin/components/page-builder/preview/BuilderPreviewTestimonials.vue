<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>

<template>
  <div
    class="d-flex flex-wrap justify-center gap-2"
    :class="config.layout === 'grid' ? '' : 'flex-column'"
  >
    <VCard
      v-for="(item, index) in config.items"
      :key="index"
      class="pa-3 text-center"
      :class="config.layout === 'grid' ? 'flex-grow-1' : ''"
      style="min-width: 160px; max-width: 220px"
      variant="outlined"
    >
      <VRating
        v-if="item.rating"
        :model-value="item.rating"
        readonly
        density="compact"
        color="amber"
        size="small"
      />
      <div class="text-caption mt-1">
        "{{ item.quote }}"
      </div>
      <div class="text-body-2 font-weight-medium mt-1">
        {{ item.name }}
      </div>
      <div class="text-caption text-medium-emphasis">
        {{ item.role }}
      </div>
    </VCard>
  </div>
</template>
