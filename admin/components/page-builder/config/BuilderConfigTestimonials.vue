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

  items.push({ name: 'Cliente', role: 'Comprador', quote: 'Excelente servicio', avatar: '', rating: 5 })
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
    <VSelect
      label="Disposición"
      :model-value="config.layout"
      :items="['grid', 'carousel']"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, layout: $event })"
    />
    <VSlider
      v-if="config.layout === 'grid'"
      label="Columnas"
      :model-value="config.columns"
      :min="1"
      :max="4"
      thumb-label
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, columns: $event })"
    />
    <VSwitch
      label="Autoplay"
      :model-value="config.autoplay"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, autoplay: $event })"
    />
    <VDivider class="mb-2" />
    <div
      v-for="(item, index) in config.items"
      :key="index"
      class="mb-3 pa-2 border rounded"
    >
      <div class="d-flex align-center mb-1">
        <span class="text-caption font-weight-medium flex-grow-1">Testimonio {{ index + 1 }}</span>
        <VBtn
          icon="ri-delete-bin-6-line"
          size="small"
          variant="text"
          color="error"
          @click="removeItem(index)"
        />
      </div>
      <VTextarea
        label="Cita"
        :model-value="item.quote"
        hide-details
        density="compact"
        rows="2"
        class="mb-1"
        @update:model-value="updateItem(index, 'quote', $event)"
      />
      <VTextField
        label="Nombre"
        :model-value="item.name"
        hide-details
        density="compact"
        class="mb-1"
        @update:model-value="updateItem(index, 'name', $event)"
      />
      <VTextField
        label="Cargo"
        :model-value="item.role"
        hide-details
        density="compact"
        class="mb-1"
        @update:model-value="updateItem(index, 'role', $event)"
      />
      <VTextField
        label="URL avatar"
        :model-value="item.avatar"
        hide-details
        density="compact"
        class="mb-1"
        @update:model-value="updateItem(index, 'avatar', $event)"
      />
      <VSlider
        label="Calificación"
        :model-value="item.rating"
        :min="0"
        :max="5"
        thumb-label
        hide-details
        density="compact"
        @update:model-value="updateItem(index, 'rating', $event)"
      />
    </div>
    <VBtn
      color="primary"
      variant="tonal"
      size="small"
      prepend-icon="ri-add-line"
      @click="addItem"
    >
      Añadir testimonio
    </VBtn>
  </div>
</template>
