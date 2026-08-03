<template>
  <section class="max-w-7xl mx-auto px-4 py-8">
    <div
      class="flex gap-2 border-b border-gray-200 mb-4"
      :class="alignmentClass"
    >
      <button
        v-for="(tab, index) in config.tabs || []"
        :key="index"
        class="px-4 py-2 text-sm font-medium border-b-2 transition-colors -mb-px"
        :class="index === activeTab
          ? 'border-orange-600 text-orange-600'
          : 'border-transparent text-gray-500 hover:text-gray-800'"
        @click="activeTab = index"
      >
        {{ tab.label || `Pestaña ${index + 1}` }}
      </button>
    </div>
    <div
      v-if="config.tabs?.[activeTab]"
      class="prose max-w-none text-gray-700"
    >
      {{ config.tabs[activeTab].content }}
    </div>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{ config: Record<string, any> }>()

const activeTab = ref(0)

const alignmentClass = computed(() => {
  const alignment = props.config.alignment || 'start'
  return {
    start: 'justify-start',
    center: 'justify-center',
    end: 'justify-end',
  }[alignment] || 'justify-start'
})
</script>
