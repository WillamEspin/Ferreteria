<template>
  <section class="max-w-7xl mx-auto px-4 py-8">
    <div
      class="grid gap-4"
      :style="{ gridTemplateColumns: `repeat(${config.columns || 3}, 1fr)` }"
    >
      <div
        v-for="(img, idx) in images"
        :key="idx"
        class="aspect-square bg-gray-100 rounded-lg overflow-hidden"
      >
        <img
          :src="img"
          :alt="'Galería ' + (idx + 1)"
          class="w-full h-full object-cover hover:scale-105 transition-transform duration-300 cursor-pointer"
          @click="openLightbox(idx)"
        />
      </div>
    </div>

    <!-- Lightbox -->
    <div
      v-if="lightboxOpen"
      class="fixed inset-0 z-50 bg-black/90 flex items-center justify-center"
      @click="lightboxOpen = false"
    >
      <img :src="images[lightboxIndex]" alt="" class="max-w-[90vw] max-h-[90vh] object-contain" />
      <button class="absolute top-4 right-4 text-white text-2xl" @click="lightboxOpen = false">&times;</button>
    </div>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{ config: Record<string, any> }>()

const images = computed(() => props.config.images || [])
const lightboxOpen = ref(false)
const lightboxIndex = ref(0)

function openLightbox(idx: number) {
  lightboxIndex.value = idx
  lightboxOpen.value = true
}
</script>
