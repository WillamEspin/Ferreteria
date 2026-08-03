<script setup lang="ts">
const props = defineProps<{ config: Record<string, any> }>()
const emit = defineEmits(['update:config'])

function updateItem(index: number, key: string, value: any) {
  const items = [...(props.config.items || [])]

  items[index] = { ...items[index], [key]: value }
  emit('update:config', { ...props.config, items })
}

function addItem() {
  const items = [...(props.config.items || [])]

  items.push({ icon: 'shield', title: 'Nueva característica', description: 'Descripción' })
  emit('update:config', { ...props.config, items })
}

function removeItem(index: number) {
  const items = [...(props.config.items || [])]

  items.splice(index, 1)
  emit('update:config', { ...props.config, items })
}
</script>

<template>
  <div>
    <VSlider
      label="Columnas"
      :model-value="config.columns"
      :min="1"
      :max="6"
      thumb-label
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, columns: $event })"
    />
    <VDivider class="mb-2" />
    <div
      v-for="(item, index) in config.items"
      :key="index"
      class="mb-3 pa-2 border rounded"
    >
      <div class="d-flex align-center mb-1">
        <span class="text-caption font-weight-medium flex-grow-1">Característica {{ index + 1 }}</span>
        <VBtn
          icon="ri-delete-bin-6-line"
          size="small"
          variant="text"
          color="error"
          @click="removeItem(index)"
        />
      </div>
      <VTextField
        label="Icono"
        :model-value="item.icon"
        hide-details
        density="compact"
        class="mb-1"
        @update:model-value="updateItem(index, 'icon', $event)"
      />
      <VTextField
        label="Título"
        :model-value="item.title"
        hide-details
        density="compact"
        class="mb-1"
        @update:model-value="updateItem(index, 'title', $event)"
      />
      <VTextarea
        label="Descripción"
        :model-value="item.description"
        hide-details
        density="compact"
        rows="2"
        @update:model-value="updateItem(index, 'description', $event)"
      />
    </div>
    <VBtn
      color="primary"
      variant="tonal"
      size="small"
      prepend-icon="ri-add-line"
      @click="addItem"
    >
      Añadir característica
    </VBtn>
  </div>
</template>
