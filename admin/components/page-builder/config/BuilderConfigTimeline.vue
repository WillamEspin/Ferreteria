<script setup lang="ts">
const props = defineProps<{ config: Record<string, any> }>()
const emit = defineEmits(['update:config'])

function updateItem(field: string, index: number, key: string, value: any) {
  const items = [...(props.config[field] || [])]

  items[index] = { ...items[index], [key]: value }
  emit('update:config', { ...props.config, [field]: items })
}

function addItem(field: string, item: any) {
  emit('update:config', { ...props.config, [field]: [...(props.config[field] || []), item] })
}

function removeItem(field: string, index: number) {
  const items = [...(props.config[field] || [])]

  items.splice(index, 1)
  emit('update:config', { ...props.config, [field]: items })
}
</script>

<template>
  <div>
    <VSelect
      label="Alineación"
      :model-value="config.alignment"
      :items="['start', 'center', 'end']"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, alignment: $event })"
    />
    <VDivider class="mb-2" />
    <div
      v-for="(item, index) in config.items"
      :key="index"
      class="d-flex align-center mb-2"
    >
      <div class="flex-grow-1 me-2">
        <VTextField
          :label="`Título ${index + 1}`"
          :model-value="item.title"
          hide-details
          density="compact"
          @update:model-value="updateItem('items', index, 'title', $event)"
        />
        <VTextarea
          :label="`Contenido ${index + 1}`"
          :model-value="item.content"
          hide-details
          density="compact"
          rows="2"
          class="mt-1"
          @update:model-value="updateItem('items', index, 'content', $event)"
        />
        <VTextField
          label="Icono"
          :model-value="item.icon"
          hide-details
          density="compact"
          class="mt-1"
          @update:model-value="updateItem('items', index, 'icon', $event)"
        />
      </div>
      <VBtn
        icon="ri-delete-bin-6-line"
        size="small"
        variant="text"
        color="error"
        @click="removeItem('items', index)"
      />
    </div>
    <VBtn
      color="primary"
      variant="tonal"
      size="small"
      prepend-icon="ri-add-line"
      class="mt-2"
      @click="addItem('items', { title: 'Nuevo evento', content: 'Descripción', icon: 'check' })"
    >
      Añadir evento
    </VBtn>
  </div>
</template>
