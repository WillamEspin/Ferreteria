<script setup lang="ts">
const props = defineProps<{ config: Record<string, any> }>()
const emit = defineEmits(['update:config'])

function updateSlide(index: number, key: string, value: any) {
  const slides = [...(props.config.slides || [])]

  slides[index] = { ...slides[index], [key]: value }
  emit('update:config', { ...props.config, slides })
}

function addSlide() {
  const slides = [...(props.config.slides || [])]

  slides.push({ image: '', title: 'Nueva diapositiva', subtitle: '' })
  emit('update:config', { ...props.config, slides })
}

function removeSlide(index: number) {
  const slides = [...(props.config.slides || [])]

  slides.splice(index, 1)
  emit('update:config', { ...props.config, slides })
}
</script>

<template>
  <div>
    <VSwitch
      label="Autoplay"
      :model-value="config.autoplay"
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, autoplay: $event })"
    />
    <VSlider
      label="Intervalo (ms)"
      :model-value="config.interval"
      :min="2000"
      :max="15000"
      :step="500"
      thumb-label
      hide-details
      class="mb-2"
      @update:model-value="$emit('update:config', { ...config, interval: $event })"
    />
    <VDivider class="mb-2" />
    <div
      v-for="(slide, index) in config.slides"
      :key="index"
      class="mb-3 pa-2 border rounded"
    >
      <div class="d-flex align-center mb-1">
        <span class="text-caption font-weight-medium flex-grow-1">Diapositiva {{ index + 1 }}</span>
        <VBtn
          icon="ri-delete-bin-6-line"
          size="small"
          variant="text"
          color="error"
          @click="removeSlide(index)"
        />
      </div>
      <VTextField
        label="URL de imagen"
        :model-value="slide.image"
        hide-details
        density="compact"
        class="mb-1"
        @update:model-value="updateSlide(index, 'image', $event)"
      />
      <VTextField
        label="Título"
        :model-value="slide.title"
        hide-details
        density="compact"
        class="mb-1"
        @update:model-value="updateSlide(index, 'title', $event)"
      />
      <VTextField
        label="Subtítulo"
        :model-value="slide.subtitle"
        hide-details
        density="compact"
        @update:model-value="updateSlide(index, 'subtitle', $event)"
      />
    </div>
    <VBtn
      color="primary"
      variant="tonal"
      size="small"
      prepend-icon="ri-add-line"
      @click="addSlide"
    >
      Añadir diapositiva
    </VBtn>
  </div>
</template>
