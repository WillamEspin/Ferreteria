<template>
  <section class="max-w-7xl mx-auto px-4 py-8">
    <div class="flex flex-wrap items-center justify-center gap-8">
      <template
        v-for="(item, index) in items"
        :key="index"
      >
        <img
          v-if="item.url"
          :src="item.url"
          :alt="item.name || `Logo ${index + 1}`"
          class="h-10 opacity-60 hover:opacity-100 transition-opacity grayscale hover:grayscale-0"
        >
        <div
          v-else
          class="text-lg font-bold text-gray-300"
        >
          {{ item.name || `Logo ${index + 1}` }}
        </div>
      </template>
    </div>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{ config: Record<string, any> }>()

const items = computed(() => props.config.items || [])
</script>
