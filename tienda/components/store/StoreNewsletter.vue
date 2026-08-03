<script setup lang="ts">
import { ref } from 'vue'
import { useApi } from '~/composables/useApi'

interface Props {
  config?: Record<string, any>
  title?: string
  text?: string
  placeholder?: string
}

const props = withDefaults(defineProps<Props>(), {
  config: () => ({}),
  title: 'Suscríbete a nuestro newsletter',
  text: 'Recibe las últimas novedades y ofertas exclusivas directamente en tu correo.',
  placeholder: 'Tu correo electrónico',
})

const api = useApi()
const email = ref('')
const loading = ref(false)
const success = ref(false)

async function subscribe() {
  if (!email.value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) return

  loading.value = true
  success.value = false

  try {
    await api.post('/newsletter/subscribe', { email: email.value })
    success.value = true
    email.value = ''
    setTimeout(() => { success.value = false }, 4000)
  } catch {
    // toast error handled by global error handler
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <section class="bg-orange-600 py-12 md:py-16">
    <div class="mx-auto max-w-3xl px-4 text-center">
      <h2 v-if="title" class="mb-2 text-2xl font-bold text-white md:text-3xl">
        {{ title }}
      </h2>
      <p v-if="text" class="mb-6 text-orange-100 md:text-lg">
        {{ text }}
      </p>

      <form
        v-if="!success"
        @submit.prevent="subscribe"
        class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center"
      >
        <input
          v-model="email"
          type="email"
          :placeholder="placeholder"
          required
          class="w-full rounded-lg px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-300 sm:max-w-xs"
        />
        <button
          type="submit"
          :disabled="loading"
          class="flex w-full items-center justify-center rounded-lg bg-gray-900 px-6 py-3 font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
        >
          <svg v-if="loading" class="mr-2 h-4 w-4 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          {{ loading ? 'Enviando...' : 'Suscribirse' }}
        </button>
      </form>

      <div v-else class="inline-flex items-center gap-2 rounded-lg bg-orange-50 px-4 py-3 text-green-800">
        <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
        </svg>
        <span class="font-medium">¡Gracias por suscribirte!</span>
      </div>
    </div>
  </section>
</template>
