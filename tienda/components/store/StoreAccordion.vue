<template>
  <section class="max-w-7xl mx-auto px-4 py-8">
    <div
      v-for="(item, index) in config.items || []"
      :key="index"
      class="border border-gray-200 rounded-lg mb-2 overflow-hidden"
    >
      <button
        class="w-full flex items-center justify-between px-4 py-3 text-left font-medium bg-gray-50 hover:bg-gray-100 transition-colors"
        @click="toggle(index)"
      >
        <span>{{ item.title || `Ítem ${index + 1}` }}</span>
        <StoreIcon
          name="chevron-down"
          class="w-5 h-5 transition-transform"
          :class="openItems.includes(index) ? 'rotate-180' : ''"
        />
      </button>
      <div
        v-if="openItems.includes(index)"
        class="px-4 py-3 text-gray-600 text-sm"
      >
        {{ item.content }}
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{ config: Record<string, any> }>()

const openItems = ref<number[]>([0])

function toggle(index: number) {
  if (props.config.multiple) {
    if (openItems.value.includes(index))
      openItems.value = openItems.value.filter(i => i !== index)
    else
      openItems.value = [...openItems.value, index]
  }
  else {
    openItems.value = openItems.value.includes(index) ? [] : [index]
  }
}
</script>
