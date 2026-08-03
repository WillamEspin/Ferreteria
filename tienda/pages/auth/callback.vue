<template>
  <div class="flex items-center justify-center min-h-[50vh]">
    <div v-if="error" class="text-red-600 text-center">
      <p class="text-lg font-medium">Error</p>
      <p class="text-sm mt-1">{{ error }}</p>
      <NuxtLink to="/" class="text-orange-600 underline mt-3 inline-block">Volver al inicio</NuxtLink>
    </div>
    <div v-else-if="verified === 'ok'" class="text-center">
      <svg class="w-12 h-12 mx-auto text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
      <p class="mt-3 text-lg font-medium text-green-700">Correo verificado exitosamente</p>
      <NuxtLink to="/account" class="text-orange-600 underline mt-3 inline-block">Ir a Mi Cuenta</NuxtLink>
    </div>
    <div v-else-if="verified === 'already'" class="text-center">
      <p class="text-lg font-medium text-gray-700">El correo ya estaba verificado</p>
      <NuxtLink to="/account" class="text-orange-600 underline mt-3 inline-block">Ir a Mi Cuenta</NuxtLink>
    </div>
    <div v-else class="text-center">
      <svg class="w-10 h-10 mx-auto text-orange-500 animate-spin" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
      <p class="mt-3 text-gray-600">Iniciando sesión...</p>
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const router = useRouter()
const { token, fetchUser } = useCustomerAuth()

const error = ref('')
const verified = ref('')

onMounted(() => {
  const queryToken = route.query.token as string
  const queryError = route.query.error as string
  const queryVerified = route.query.verified as string

  if (queryError) {
    error.value = queryError
    return
  }

  if (queryVerified) {
    verified.value = queryVerified
    return
  }

  if (queryToken) {
    token.value = queryToken
    fetchUser().then(() => {
      router.push('/')
    })
  } else {
    error.value = 'No se recibió el token de autenticación'
  }
})
</script>
