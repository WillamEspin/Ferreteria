<template>
  <section class="max-w-7xl mx-auto px-4 py-8 flex justify-center">
    <NuxtLink
      to="/cart"
      class="relative inline-flex items-center gap-2 text-gray-700 hover:text-orange-600 transition-colors"
    >
      <StoreIcon name="cart" class="w-7 h-7" />
      <span
        v-if="config.show_count !== false"
        class="absolute -top-1 -right-2 bg-orange-600 text-white text-xs font-medium rounded-full w-5 h-5 flex items-center justify-center"
      >
        {{ count }}
      </span>
      <span
        v-if="config.title"
        class="text-sm font-medium"
      >
        {{ config.title }}
      </span>
    </NuxtLink>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{ config: Record<string, any> }>()

const { totalItems } = useCart()

const count = computed(() => {
  if (import.meta.client)
    return totalItems.value
  return 0
})
</script>
