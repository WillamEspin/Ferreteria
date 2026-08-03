<template>
  <section class="max-w-7xl mx-auto px-4 py-8 flex justify-center">
    <button
      class="px-6 py-2.5 rounded-lg text-white font-medium transition-colors"
      :style="{ background: color }"
      @click="show = true"
    >
      Mostrar notificación
    </button>
    <Teleport to="body">
      <Transition
        enter-active-class="transition ease-out duration-300"
        enter-from-class="opacity-0 translate-y-4"
        leave-active-class="transition ease-in duration-200"
        leave-to-class="opacity-0 translate-y-4"
      >
        <div
          v-if="show"
          class="fixed z-50 flex items-center gap-3 rounded-lg shadow-lg px-4 py-3 text-white text-sm"
          :class="positionClass"
          :style="{ background: color }"
        >
          <span>{{ config.message || 'Notificación' }}</span>
          <button
            v-if="config.action_text"
            class="font-semibold underline ml-2"
            @click="show = false"
          >
            {{ config.action_text }}
          </button>
          <button
            v-else
            aria-label="Cerrar"
            class="opacity-80 hover:opacity-100"
            @click="show = false"
          >
            <StoreIcon name="close" class="w-4 h-4" />
          </button>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{ config: Record<string, any> }>()

const show = ref(false)
let timeout: ReturnType<typeof setTimeout> | null = null

const color = computed(() => {
  const map: Record<string, string> = {
    primary: '#ea580c',
    success: '#16a34a',
    info: '#2563eb',
    warning: '#d97706',
    error: '#dc2626',
  }
  return map[props.config.color] || props.config.color || '#ea580c'
})

const positionClass = computed(() => {
  const map: Record<string, string> = {
    top: 'top-4 left-1/2 -translate-x-1/2',
    bottom: 'bottom-4 left-1/2 -translate-x-1/2',
    'top-left': 'top-4 left-4',
    'top-right': 'top-4 right-4',
    'bottom-left': 'bottom-4 left-4',
    'bottom-right': 'bottom-4 right-4',
  }
  return map[props.config.position] || map.bottom
})

watch(show, (value) => {
  if (timeout)
    clearTimeout(timeout)
  if (value)
    timeout = setTimeout(() => { show.value = false }, props.config.duration || 4000)
})

onUnmounted(() => {
  if (timeout)
    clearTimeout(timeout)
})
</script>
