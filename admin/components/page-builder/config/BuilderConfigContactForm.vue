<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
defineEmits(['update:config'])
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
    <VSelect
      label="Campos"
      :model-value="config.fields"
      :items="[
        { title: 'Nombre', value: 'name' },
        { title: 'Email', value: 'email' },
        { title: 'Teléfono', value: 'phone' },
        { title: 'Mensaje', value: 'message' },
        { title: 'Asunto', value: 'subject' },
      ]"
      multiple
      hide-details
      @update:model-value="$emit('update:config', { ...config, fields: $event })"
    />
  </div>
</template>
