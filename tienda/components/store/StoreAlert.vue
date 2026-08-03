<template>
  <section class="max-w-7xl mx-auto px-4 py-4">
    <div
      v-if="visible"
      class="flex items-start gap-3 rounded-lg px-4 py-3"
      :class="styles.background"
    >
      <StoreIcon
        :name="styles.icon"
        class="w-5 h-5 mt-0.5 shrink-0"
        :class="styles.text"
      />
      <div class="flex-grow">
        <div
          v-if="config.title"
          class="font-semibold"
          :class="styles.text"
        >
          {{ config.title }}
        </div>
        <div :class="[styles.text, config.title ? 'text-sm' : '']">
          {{ config.message || 'Mensaje de alerta' }}
        </div>
      </div>
      <button
        v-if="config.dismissible"
        class="shrink-0 opacity-70 hover:opacity-100"
        :class="styles.text"
        aria-label="Cerrar"
        @click="visible = false"
      >
        <StoreIcon name="close" class="w-4 h-4" />
      </button>
    </div>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{ config: Record<string, any> }>()

const visible = ref(true)

const styles = computed(() => {
  const type = props.config.type || 'info'
  const map: Record<string, { background: string, text: string, icon: string }> = {
    info: { background: 'bg-blue-50 border border-blue-200', text: 'text-blue-800', icon: 'info' },
    success: { background: 'bg-green-50 border border-green-200', text: 'text-green-800', icon: 'check-circle' },
    warning: { background: 'bg-amber-50 border border-amber-200', text: 'text-amber-800', icon: 'warning' },
    error: { background: 'bg-red-50 border border-red-200', text: 'text-red-800', icon: 'alert' },
  }
  return map[type] || map.info
})
</script>
