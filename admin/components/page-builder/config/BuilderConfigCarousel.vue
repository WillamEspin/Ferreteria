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
      label="Fuente"
      :model-value="config.source || 'on-sale'"
      :items="[
        { title: 'Ofertas (on-sale)', value: 'on-sale' },
        { title: 'Destacados (featured)', value: 'featured' },
        { title: 'Personalizada', value: 'custom' },
      ]"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, source: $event })"
    />
    <VTextField
      v-if="config.source !== 'custom'"
      label="Cantidad de productos"
      type="number"
      :model-value="config.limit"
      hide-details
      density="compact"
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, limit: Number($event) || 8 })"
    />
    <VSwitch
      label="Autoplay"
      :model-value="config.autoplay"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, autoplay: $event })"
    />
    <VDivider
      v-if="config.source === 'custom'"
      class="mb-2"
    />
    <template v-if="config.source === 'custom'">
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
          <VTextField
            label="URL de imagen"
            :model-value="item.image"
            hide-details
            density="compact"
            class="mt-1"
            @update:model-value="updateItem('items', index, 'image', $event)"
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
        @click="addItem('items', { title: 'Nuevo ítem', image: '' })"
      >
        Añadir ítem
      </VBtn>
    </template>
  </div>
</template>
