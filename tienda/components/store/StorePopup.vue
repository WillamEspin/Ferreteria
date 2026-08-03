<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'

interface Props {
  config?: Record<string, any>
  dismissKey?: string
}

const props = withDefaults(defineProps<Props>(), {
  config: () => ({}),
  dismissKey: 'popup_dismissed',
})

const localKey = computed(() => `${props.dismissKey}_popup_dismissed`)
const showPopup = ref(false)
const isDismissed = ref(false)

onMounted(() => {
  if (typeof window === 'undefined') return
  const stored = localStorage.getItem(localKey.value)
  isDismissed.value = !!stored
  if (!isDismissed.value && props.config?.enabled) {
    showPopup.value = true
  }
})

function dismiss() {
  showPopup.value = false
  isDismissed.value = true
  if (typeof window !== 'undefined') {
    localStorage.setItem(localKey.value, '1')
  }
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="showPopup"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      @click.self="dismiss"
    >
      <div class="w-full max-w-md rounded-xl bg-white p-6 shadow-2xl">
        <button
          class="absolute right-4 top-4 text-gray-400 hover:text-gray-600"
          @click="dismiss"
        >
          <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div v-if="config?.image" class="mb-4 overflow-hidden rounded-lg">
          <img :src="config.image" alt="Promoción" class="h-48 w-full object-cover" />
        </div>

        <h3 v-if="config?.title" class="mb-2 text-xl font-bold text-gray-900">
          {{ config.title }}
        </h3>

        <p v-if="config?.body" class="mb-6 text-gray-600">
          {{ config.body }}
        </p>

        <a
          v-if="config?.cta_url"
          :href="config.cta_url"
          target="_blank"
          class="flex w-full items-center justify-center rounded-lg bg-orange-600 px-4 py-3 font-semibold text-white transition hover:bg-orange-700"
        >
          {{ config.cta_text || 'Ver más' }}
        </a>

        <button
          v-else
          class="mt-2 w-full rounded-lg border border-gray-300 px-4 py-2 font-medium text-gray-600 transition hover:bg-gray-50"
          @click="dismiss"
        >
          Cerrar
        </button>
      </div>
    </div>
  </Teleport>
</template>
