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
    <VTextarea
      label="Mensaje"
      :model-value="config.message"
      hide-details
      rows="3"
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, message: $event })"
    />
    <VSelect
      label="Tipo"
      :model-value="config.type"
      :items="[
        { title: 'Info', value: 'info' },
        { title: 'Éxito', value: 'success' },
        { title: 'Advertencia', value: 'warning' },
        { title: 'Error', value: 'error' },
      ]"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, type: $event })"
    />
    <VSwitch
      label="Permitir cerrar"
      :model-value="config.dismissible"
      hide-details
      @update:model-value="$emit('update:config', { ...config, dismissible: $event })"
    />
  </div>
</template>
