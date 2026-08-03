<template>
  <div class="relative overflow-hidden">
    <div
      class="flex transition-transform duration-500"
      :style="{ transform: `translateX(-${currentSlide * 100}%)` }"
    >
      <div
        v-for="(slide, idx) in slides"
        :key="idx"
        class="min-w-full relative flex items-center justify-center"
        :style="{ background: `url(${slide.image}) center/cover no-repeat`, minHeight: '400px' }"
      >
        <div class="absolute inset-0 bg-black/40" />
        <div class="relative z-10 text-center text-white py-16 px-4">
          <h2 v-if="slide.title" class="text-3xl md:text-5xl font-bold mb-4">{{ slide.title }}</h2>
          <p v-if="slide.subtitle" class="text-lg md:text-xl">{{ slide.subtitle }}</p>
        </div>
      </div>
    </div>

    <button
      v-if="slides.length > 1"
      class="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-2 rounded-full"
      @click="prevSlide"
    >
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" /></svg>
    </button>
    <button
      v-if="slides.length > 1"
      class="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-2 rounded-full"
      @click="nextSlide"
    >
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" /></svg>
    </button>

    <div v-if="slides.length > 1" class="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
      <button
        v-for="(_, idx) in slides"
        :key="idx"
        :class="['w-3 h-3 rounded-full transition-colors', idx === currentSlide ? 'bg-orange-600' : 'bg-white/50']"
        @click="currentSlide = idx"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ config: Record<string, any> }>()

const slides = computed(() => props.config.slides || [])
const currentSlide = ref(0)
const interval = ref<ReturnType<typeof setInterval> | null>(null)

function nextSlide() {
  currentSlide.value = (currentSlide.value + 1) % slides.value.length
}

function prevSlide() {
  currentSlide.value = (currentSlide.value - 1 + slides.value.length) % slides.value.length
}

onMounted(() => {
  if (props.config.autoplay && slides.value.length > 1) {
    interval.value = setInterval(nextSlide, props.config.interval || 5000)
  }
})

onUnmounted(() => {
  if (interval.value) clearInterval(interval.value)
})
</script>
