<template>
  <section class="max-w-7xl mx-auto px-4 py-4 flex justify-center">
    <span
      class="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium"
      :class="colorClass"
    >
      <StoreIcon
        v-if="config.icon"
        :name="config.icon"
        class="w-4 h-4"
      />
      {{ config.text || 'Etiqueta' }}
      <button
        v-if="config.closable"
        aria-label="Quitar"
        class="opacity-70 hover:opacity-100"
        @click="visible = false"
      >
        <StoreIcon name="close" class="w-3.5 h-3.5" />
      </button>
    </span>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{ config: Record<string, any> }>()

const visible = ref(true)

const colorClass = computed(() => {
  const color = props.config.color || 'primary'
  const map: Record<string, string> = {
    primary: 'bg-orange-100 text-orange-700',
    success: 'bg-green-100 text-green-700',
    info: 'bg-blue-100 text-blue-700',
    warning: 'bg-amber-100 text-amber-700',
    error: 'bg-red-100 text-red-700',
  }
  return map[color] || map.primary
})
</script>
