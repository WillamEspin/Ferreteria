<script setup lang="ts">
const props = defineProps<{ config: Record<string, any> }>()
const emit = defineEmits(['update:config'])

function updateField(index: number, key: string, value: any) {
  const fields = [...(props.config.fields || [])]

  fields[index] = { ...fields[index], [key]: value }
  emit('update:config', { ...props.config, fields })
}

function addField() {
  const fields = [...(props.config.fields || [])]

  fields.push({ type: 'text', label: 'Campo', name: `campo_${fields.length + 1}`, required: false, placeholder: '', options: [] })
  emit('update:config', { ...props.config, fields })
}

function removeField(index: number) {
  const fields = [...(props.config.fields || [])]

  fields.splice(index, 1)
  emit('update:config', { ...props.config, fields })
}
</script>

<template>
  <div>
    <VTextField
      label="Título"
      :model-value="config.title"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, title: $event })"
    />
    <VDivider class="mb-2" />
    <div
      v-for="(field, index) in config.fields"
      :key="index"
      class="mb-3 pa-2 border rounded"
    >
      <div class="d-flex align-center">
        <span class="text-caption font-weight-medium flex-grow-1">Campo {{ index + 1 }}</span>
        <VBtn
          icon="ri-delete-bin-6-line"
          size="small"
          variant="text"
          color="error"
          @click="removeField(index)"
        />
      </div>
      <VSelect
        label="Tipo"
        :model-value="field.type"
        :items="[
          { title: 'Texto', value: 'text' },
          { title: 'Email', value: 'email' },
          { title: 'Teléfono', value: 'tel' },
          { title: 'Número', value: 'number' },
          { title: 'Textarea', value: 'textarea' },
          { title: 'Select', value: 'select' },
          { title: 'Checkbox', value: 'checkbox' },
          { title: 'Switch', value: 'switch' },
          { title: 'Fecha', value: 'date' },
          { title: 'Radio', value: 'radio' },
        ]"
        hide-details
        density="compact"
        class="mb-1"
        @update:model-value="updateField(index, 'type', $event)"
      />
      <VTextField
        label="Etiqueta"
        :model-value="field.label"
        hide-details
        density="compact"
        class="mb-1"
        @update:model-value="updateField(index, 'label', $event)"
      />
      <VTextField
        label="Nombre (name)"
        :model-value="field.name"
        hide-details
        density="compact"
        class="mb-1"
        @update:model-value="updateField(index, 'name', $event)"
      />
      <VTextField
        label="Placeholder"
        :model-value="field.placeholder"
        hide-details
        density="compact"
        class="mb-1"
        @update:model-value="updateField(index, 'placeholder', $event)"
      />
      <VSwitch
        label="Requerido"
        :model-value="field.required"
        hide-details
        density="compact"
        @update:model-value="updateField(index, 'required', $event)"
      />
      <template v-if="field.type === 'select' || field.type === 'radio' || field.type === 'checkbox'">
        <VTextField
          label="Opciones (separadas por comas)"
          :model-value="(field.options || []).join(', ')"
          hide-details
          density="compact"
          class="mt-1"
          @update:model-value="updateField(index, 'options', ($event || '').split(',').map((o: string) => o.trim()).filter(Boolean))"
        />
      </template>
    </div>
    <VBtn
      color="primary"
      variant="tonal"
      size="small"
      prepend-icon="ri-add-line"
      class="mb-2"
      @click="addField"
    >
      Añadir campo
    </VBtn>
    <VDivider class="mb-2" />
    <VTextField
      label="Texto del botón"
      :model-value="config.submit_text"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, submit_text: $event })"
    />
    <VSelect
      label="Acción al enviar"
      :model-value="config.submit_action"
      :items="[
        { title: 'Enviar por email', value: 'email' },
        { title: 'Enviar por WhatsApp', value: 'whatsapp' },
        { title: 'Enviar por mailto', value: 'mailto' },
        { title: 'Solo mostrar mensaje', value: 'none' },
      ]"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, submit_action: $event })"
    />
    <VTextField
      v-if="config.submit_action === 'email'"
      label="Correo destinatario"
      :model-value="config.email_recipient"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, email_recipient: $event })"
    />
    <VTextField
      label="Mensaje de éxito"
      :model-value="config.success_message"
      hide-details
      @update:model-value="$emit('update:config', { ...config, success_message: $event })"
    />
  </div>
</template>
