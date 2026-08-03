<template>
  <section class="max-w-7xl mx-auto px-4 py-8">
    <div class="relative border-l-2 border-orange-200 ml-3 pl-6 space-y-6">
      <div
        v-for="(item, index) in config.items || []"
        :key="index"
        class="relative"
      >
        <span
          class="absolute -left-[38px] top-1 w-4 h-4 rounded-full bg-orange-600 ring-4 ring-orange-100 flex items-center justify-center"
        >
          <StoreIcon
            v-if="item.icon"
            :name="item.icon"
            class="w-3 h-3 text-white"
          />
        </span>
        <div class="font-medium text-gray-900">{{ item.title || `Evento ${index + 1}` }}</div>
        <div class="text-sm text-gray-500">{{ item.content }}</div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>
