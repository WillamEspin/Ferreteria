<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
defineEmits(['update:config'])
</script>

<template>
  <div>
    <VTextField
      label="Texto"
      :model-value="config.text"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, text: $event })"
    />
    <VSelect
      label="Acción"
      :model-value="config.action"
      :items="[
        { title: 'Ir a un enlace', value: 'link' },
        { title: 'WhatsApp', value: 'whatsapp' },
        { title: 'Enviar email', value: 'mailto' },
        { title: 'Llamar', value: 'tel' },
        { title: 'Desplazarse a sección', value: 'scroll' },
        { title: 'Sin acción', value: 'none' },
      ]"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, action: $event })"
    />
    <VTextField
      v-if="config.action === 'link' || config.action === 'scroll'"
      label="URL o selector (#seccion)"
      :model-value="config.link"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, link: $event })"
    />
    <VTextField
      v-if="config.action === 'whatsapp'"
      label="Número de WhatsApp"
      :model-value="config.whatsapp_number"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, whatsapp_number: $event })"
    />
    <VTextField
      v-if="config.action === 'mailto'"
      label="Correo destino"
      :model-value="config.email"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, email: $event })"
    />
    <VTextField
      v-if="config.action === 'tel'"
      label="Número de teléfono"
      :model-value="config.phone"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, phone: $event })"
    />
    <VTextField
      label="Color"
      :model-value="config.variant"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, variant: $event })"
    />
    <VSelect
      label="Tamaño"
      :model-value="config.size"
      :items="['small', 'medium', 'large']"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, size: $event })"
    />
    <VTextField
      label="Icono"
      :model-value="config.icon"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, icon: $event })"
    />
    <VSwitch
      label="Ancho completo"
      :model-value="config.block"
      hide-details
      @update:model-value="$emit('update:config', { ...config, block: $event })"
    />
  </div>
</template>
