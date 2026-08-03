<script setup lang="ts">
const props = defineProps<{ config: Record<string, any> }>()
const emit = defineEmits(['update:config'])

function updateImage(index: number, value: string) {
  const images = [...(props.config.images || [])]

  images[index] = value
  emit('update:config', { ...props.config, images })
}

function addImage() {
  emit('update:config', { ...props.config, images: [...(props.config.images || []), ''] })
}

function removeImage(index: number) {
  const images = [...(props.config.images || [])]

  images.splice(index, 1)
  emit('update:config', { ...props.config, images })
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
      v-for="(image, index) in config.images"
      :key="index"
      class="d-flex align-center mb-2"
    >
      <VTextField
        :label="`Imagen ${index + 1}`"
        :model-value="image"
        hide-details
        density="compact"
        class="me-2 flex-grow-1"
        @update:model-value="updateImage(index, $event)"
      />
      <VBtn
        icon="ri-delete-bin-6-line"
        size="small"
        variant="text"
        color="error"
        @click="removeImage(index)"
      />
    </div>
    <VBtn
      color="primary"
      variant="tonal"
      size="small"
      prepend-icon="ri-add-line"
      @click="addImage"
    >
      Añadir imagen
    </VBtn>
  </div>
</template>
