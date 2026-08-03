<script setup lang="ts">
defineProps<{ config: Record<string, any> }>()
</script>

<template>
  <div
    v-if="config.slides?.length"
    class="d-flex"
    style="gap: 8px; overflow: hidden"
  >
    <div
      v-for="(slide, index) in config.slides.slice(0, 3)"
      :key="index"
      class="rounded flex-grow-1 d-flex align-center justify-center text-white"
      :style="{ background: `url(${slide.image}) center/cover`, minHeight: '160px', backgroundSize: 'cover' }"
    >
      <div class="text-center px-2">
        <div class="text-h6 font-weight-bold">
          {{ slide.title }}
        </div>
        <div class="text-caption">
          {{ slide.subtitle }}
        </div>
      </div>
    </div>
  </div>
  <div
    v-else
    class="d-flex align-center justify-center text-medium-emphasis"
    style="height: 160px"
  >
    Slider: añade diapositivas en configuración
  </div>
</template>
