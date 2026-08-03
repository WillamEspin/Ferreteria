<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>

<template>
  <div class="pa-2">
    <div
      v-if="config.title"
      class="text-body-1 font-weight-medium mb-2"
    >
      {{ config.title || 'Contacto' }}
    </div>
    <VTextField
      label="Nombre"
      density="compact"
      hide-details
      class="mb-1"
    />
    <VTextField
      label="Email"
      density="compact"
      hide-details
      class="mb-1"
    />
    <VTextarea
      label="Mensaje"
      density="compact"
      hide-details
      rows="2"
      class="mb-1"
    />
    <VBtn
      color="primary"
      density="compact"
    >
      Enviar
    </VBtn>
  </div>
</template>
