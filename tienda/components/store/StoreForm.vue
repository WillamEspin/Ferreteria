<template>
  <section class="max-w-3xl mx-auto px-4 py-8">
    <h2
      v-if="config.title"
      class="text-2xl font-bold mb-6"
    >
      {{ config.title }}
    </h2>

    <div
      v-if="success"
      class="bg-green-50 border border-green-200 text-green-800 rounded-lg px-4 py-3 mb-4"
    >
      {{ config.success_message || 'Gracias por tu mensaje' }}
    </div>
    <div
      v-if="error"
      class="bg-red-50 border border-red-200 text-red-800 rounded-lg px-4 py-3 mb-4"
    >
      {{ error }}
    </div>

    <form
      v-else
      class="space-y-4"
      @submit.prevent="submit"
    >
      <div
        v-for="(field, index) in config.fields || []"
        :key="index"
      >
        <label class="block text-sm font-medium mb-1">
          {{ field.label }}
          <span v-if="field.required" class="text-red-600">*</span>
        </label>

        <textarea
          v-if="field.type === 'textarea'"
          v-model="values[field.name]"
          :placeholder="field.placeholder"
          :required="field.required"
          rows="4"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
        />
        <select
          v-else-if="field.type === 'select'"
          v-model="values[field.name]"
          :required="field.required"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none bg-white"
        >
          <option value="" disabled>Selecciona...</option>
          <option
            v-for="option in field.options || []"
            :key="option"
            :value="option"
          >
            {{ option }}
          </option>
        </select>
        <div
          v-else-if="field.type === 'checkbox'"
          class="flex items-center gap-2"
        >
          <input
            v-model="values[field.name]"
            type="checkbox"
            :required="field.required"
            class="w-4 h-4 accent-orange-600"
          >
          <span class="text-sm">{{ field.placeholder || field.label }}</span>
        </div>
        <label
          v-else-if="field.type === 'switch'"
          class="flex items-center gap-2 cursor-pointer"
        >
          <input
            v-model="values[field.name]"
            type="checkbox"
            class="w-4 h-4 accent-orange-600"
          >
          <span class="text-sm">{{ field.placeholder || field.label }}</span>
        </label>
        <div
          v-else-if="field.type === 'radio'"
          class="space-y-1"
        >
          <label
            v-for="option in field.options || []"
            :key="option"
            class="flex items-center gap-2 cursor-pointer"
          >
            <input
              v-model="values[field.name]"
              type="radio"
              :name="field.name"
              :value="option"
              :required="field.required"
              class="accent-orange-600"
            >
            <span class="text-sm">{{ option }}</span>
          </label>
        </div>
        <input
          v-else
          v-model="values[field.name]"
          :type="field.type || 'text'"
          :placeholder="field.placeholder"
          :required="field.required"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
        >
      </div>

      <button
        type="submit"
        :disabled="submitting"
        class="bg-orange-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-orange-700 transition-colors disabled:opacity-50"
      >
        {{ submitting ? 'Enviando...' : (config.submit_text || 'Enviar') }}
      </button>
    </form>
  </section>
</template>

<script setup lang="ts">
import { useApi } from '~/composables/useApi'

const props = defineProps<{ config: Record<string, any> }>()

const api = useApi()
const values = reactive<Record<string, any>>({})
const success = ref(false)
const error = ref('')
const submitting = ref(false)

const FIELDS = (props.config.fields || []) as Array<{
  name: string
  type: string
  default?: any
}>

for (const field of FIELDS) {
  if (field.type === 'checkbox' || field.type === 'switch')
    values[field.name] = false
  else if (field.name)
    values[field.name] = ''
}

async function submit() {
  submitting.value = true
  error.value = ''
  const action = props.config.submit_action || 'email'
  try {
    if (action === 'email') {
      await api.post('/contact', {
        name: values.name || '',
        email: values.email || '',
        subject: values.subject || (props.config.title || 'Mensaje'),
        message: values.message || Object.entries(values).filter(([k]) => k !== 'name' && k !== 'email' && k !== 'subject').map(([k, v]) => `${k}: ${v}`).join('\n'),
      })
      success.value = true
    }
    else if (action === 'whatsapp') {
      const number = props.config.whatsapp_number || props.config.email_recipient
      const text = encodeURIComponent(`Hola, mi nombre es ${values.name || ''}. ${values.message || ''}`)
      window.open(`https://wa.me/${number || ''}?text=${text}`, '_blank')
      success.value = true
    }
    else if (action === 'mailto') {
      const recipient = props.config.email_recipient || ''
      const subject = encodeURIComponent(values.subject || props.config.title || 'Mensaje')
      const body = encodeURIComponent(values.message || '')
      window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`
      success.value = true
    }
    else {
      success.value = true
    }
  }
  catch {
    error.value = 'No se pudo enviar el mensaje. Inténtalo de nuevo.'
  }
  finally {
    submitting.value = false
  }
}
</script>
