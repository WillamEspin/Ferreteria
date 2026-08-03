<template>
  <nav class="max-w-7xl mx-auto px-4 py-3">
    <ol class="flex items-center space-x-2 text-sm text-gray-500">
      <li>
        <NuxtLink to="/" class="hover:text-orange-600">{{ config.home_text || 'Inicio' }}</NuxtLink>
      </li>
      <li v-for="(crumb, idx) in crumbs" :key="idx" class="flex items-center space-x-2">
        <span>/</span>
        <NuxtLink v-if="idx < crumbs.length - 1" :to="crumb.to" class="hover:text-orange-600">
          {{ crumb.label }}
        </NuxtLink>
        <span v-else class="text-gray-900 font-medium">{{ crumb.label }}</span>
      </li>
    </ol>
  </nav>
</template>

<script setup lang="ts">
const props = defineProps<{ config: Record<string, any> }>()
const route = useRoute()

const crumbs = computed(() => {
  if (props.config.items?.length) {
    return props.config.items.map((item: any) => ({
      label: item.text,
      to: item.to,
    }))
  }
  const parts = route.path.split('/').filter(Boolean)
  return parts.map((part, idx) => ({
    label: part.charAt(0).toUpperCase() + part.slice(1).replace(/-/g, ' '),
    to: '/' + parts.slice(0, idx + 1).join('/'),
  }))
})
</script>
