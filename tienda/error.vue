<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50">
    <div class="text-center px-4">
      <h1 class="text-6xl font-bold text-gray-300 mb-4">{{ error?.statusCode || 404 }}</h1>
      <h2 class="text-2xl font-semibold mb-2">{{ error?.message || 'Página no encontrada' }}</h2>
      <p class="text-gray-500 mb-8">La página que buscas no existe o ha sido movida.</p>
      <NuxtLink to="/" class="inline-block bg-orange-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-orange-700 transition-colors">
        Volver al inicio
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ error: any }>()
</script>
