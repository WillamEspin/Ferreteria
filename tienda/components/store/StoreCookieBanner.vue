<script setup lang="ts">
import { ref, onMounted } from 'vue'

interface Props {
  config?: Record<string, any>
}

const props = withDefaults(defineProps<Props>(), {
  config: () => ({}),
})

const showBanner = ref(false)
const hasConsent = ref(false)

onMounted(() => {
  if (typeof window === 'undefined') return
  const stored = localStorage.getItem('cookies_consent')
  if (!stored && props.config?.enabled !== false) {
    showBanner.value = true
  } else {
    hasConsent.value = true
  }
})

function handleConsent(accepted: boolean) {
  showBanner.value = false
  hasConsent.value = true
  if (typeof window !== 'undefined') {
    localStorage.setItem('cookies_consent', accepted ? 'accepted' : 'denied')
  }
}
</script>

<template>
  <Teleport v-if="showBanner" to="body">
    <div class="fixed bottom-0 left-0 right-0 z-50">
      <div class="mx-auto max-w-5xl px-4 pb-4 pt-2 sm:px-6 lg:px-8">
        <div class="max-h-[70vh] overflow-y-auto rounded-t-xl bg-white p-5 shadow-lg md:max-h-[30rem]">
          <h3 v-if="config?.title" class="mb-1 text-lg font-bold text-gray-900">
            {{ config.title }}
          </h3>

          <p v-if="config?.text" class="mb-4 text-sm text-gray-600">
            {{ config.text }}
          </p>

          <div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-end sm:gap-3">
            <button
              class="w-full rounded-lg border border-gray-300 px-5 py-2.5 font-medium text-gray-700 transition hover:bg-gray-50 sm:w-auto"
              @click="handleConsent(false)"
            >
              Rechazar
            </button>
            <button
              class="w-full rounded-lg bg-orange-600 px-5 py-2.5 font-semibold text-white transition hover:bg-orange-700 sm:w-auto"
              @click="handleConsent(true)"
            >
              Aceptar
            </button>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>
