<template>
  <section class="max-w-7xl mx-auto px-4 py-8">
    <component
      :is="config.ordered ? 'ol' : 'ul'"
      :class="[config.dense ? 'space-y-0' : 'space-y-2']"
    >
      <li
        v-for="(item, index) in config.items || []"
        :key="index"
        class="flex items-center gap-2 text-gray-700"
        :class="config.divided && index < (config.items?.length || 0) - 1 ? 'border-b border-gray-100 pb-2' : ''"
      >
        <StoreIcon
          v-if="item.icon && !config.ordered"
          :name="item.icon"
          class="w-4 h-4 text-orange-600 shrink-0"
        />
        <span v-else-if="config.ordered" class="font-semibold text-orange-600 w-5">
          {{ index + 1 }}.
        </span>
        <span>{{ item.text || `Elemento ${index + 1}` }}</span>
      </li>
    </component>
  </section>
</template>

<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>
