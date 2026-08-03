<template>
  <section class="max-w-4xl mx-auto px-4 py-8">
    <div class="aspect-video bg-gray-100 rounded-lg overflow-hidden">
      <iframe
        v-if="config.url"
        :src="embedUrl"
        class="w-full h-full"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen
      />
      <div v-else class="w-full h-full flex items-center justify-center text-gray-400">
        <svg class="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{ config: Record<string, any> }>()

const embedUrl = computed(() => {
  if (!props.config.url) return ''
  const url = props.config.url
  if (url.includes('youtube.com') || url.includes('youtu.be')) {
    const id = url.match(/(?:v=|\/)([\w-]+)(?:\?|&|$)/)?.[1]
    return id ? `https://www.youtube.com/embed/${id}` : url
  }
  return url
})
</script>
