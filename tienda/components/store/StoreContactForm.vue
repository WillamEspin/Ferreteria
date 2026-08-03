<template>
  <section class="max-w-3xl mx-auto px-4 py-8">
    <h2
      v-if="config.title"
      class="text-2xl font-bold mb-6"
    >
      {{ config.title || 'Contacto' }}
    </h2>
    <div
      v-if="success"
      class="bg-green-50 border border-green-200 text-green-800 rounded-lg px-4 py-3"
    >
      {{ config.success_message || 'Mensaje enviado correctamente' }}
    </div>
    <form
      v-else
      class="space-y-4"
      @submit.prevent="submit"
    >
      <div
        v-for="field in fields"
        :key="field"
      >
        <label class="block text-sm font-medium mb-1 capitalize">{{ field }}</label>
        <textarea
          v-if="field === 'message'"
          v-model="form[field]"
          required
          rows="4"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
        />
        <input
          v-else
          v-model="form[field]"
          :type="field === 'email' ? 'email' : 'text'"
          required
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
        >
      </div>
      <button
        type="submit"
        class="bg-orange-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-orange-700 transition-colors"
      >
        Enviar mensaje
      </button>
    </form>
  </section>
</template>

<script setup lang="ts">
import { useApi } from '~/composables/useApi'

const props = defineProps<{ config: Record<string, any> }>()

const api = useApi()
const fields = computed(() => (props.config.fields?.length ? props.config.fields : ['name', 'email', 'message']))
const form = reactive<Record<string, string>>({})
const success = ref(false)

async function submit() {
  try {
    await api.post('/contact', {
      name: form.name || '',
      email: form.email || '',
      subject: form.subject || props.config.title || 'Contacto',
      message: form.message || '',
    })
    success.value = true
  }
  catch {
    // ignore
  }
}
</script>
