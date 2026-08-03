<template>
  <div class="max-w-2xl mx-auto px-4 py-8">
    <h1 class="text-2xl font-bold mb-6">Mi Cuenta</h1>

    <div v-if="!isLoggedIn" class="text-center py-8">
      <p class="text-gray-500 mb-4">Debes iniciar sesión para ver tu cuenta.</p>
      <button
        class="px-6 py-2 text-white rounded-lg"
        :style="{ backgroundColor: '#ff6f00' }"
        @click="showAuthModal = true"
      >
        Iniciar Sesión
      </button>
    </div>

    <div v-else class="space-y-6">
      <div v-if="!isVerified" class="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-sm text-yellow-800">
        Tu correo electrónico no ha sido verificado.
        <button class="underline font-medium ml-1" @click="handleResendVerification">Reenviar correo de verificación</button>
      </div>

      <div class="bg-white border rounded-lg p-6">
        <h2 class="text-lg font-semibold mb-4">Información Personal</h2>
        <form class="grid grid-cols-1 sm:grid-cols-2 gap-4" @submit.prevent="saveProfile">
          <div>
            <label class="block text-sm text-gray-500 mb-1">Nombre</label>
            <input v-model="form.name" type="text" required class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" />
          </div>
          <div>
            <label class="block text-sm text-gray-500 mb-1">Correo electrónico</label>
            <input v-model="form.email" type="email" required class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" />
          </div>
          <div>
            <label class="block text-sm text-gray-500 mb-1">Teléfono</label>
            <input v-model="form.phone" type="tel" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" />
          </div>
          <div>
            <label class="block text-sm text-gray-500 mb-1">WhatsApp</label>
            <input v-model="form.whatsapp" type="tel" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" />
          </div>
          <div>
            <label class="block text-sm text-gray-500 mb-1">RFC</label>
            <input v-model="form.document_number" type="text" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" />
          </div>
          <div>
            <label class="block text-sm text-gray-500 mb-1">Dirección</label>
            <input v-model="form.address" type="text" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" />
          </div>
          <div>
            <label class="block text-sm text-gray-500 mb-1">Ciudad</label>
            <input v-model="form.city" type="text" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" />
          </div>
          <div>
            <label class="block text-sm text-gray-500 mb-1">Estado</label>
            <input v-model="form.state" type="text" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" />
          </div>
          <div>
            <label class="block text-sm text-gray-500 mb-1">Código Postal</label>
            <input v-model="form.zipcode" type="text" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" />
          </div>
          <button
            type="submit"
            class="sm:col-span-2 px-6 py-2 text-white rounded-lg font-medium disabled:opacity-50"
            :style="{ backgroundColor: '#ff6f00' }"
            :disabled="saving"
          >
            {{ saving ? 'Guardando...' : 'Guardar cambios' }}
          </button>
          <p v-if="saveMessage" class="sm:col-span-2 text-sm" :class="saveError ? 'text-red-600' : 'text-green-600'">{{ saveMessage }}</p>
        </form>
      </div>

      <div class="bg-white border rounded-lg p-6">
        <h2 class="text-lg font-semibold mb-4">Mis Pedidos</h2>
        <p class="text-gray-500 text-sm">Consulta el estado de tus pedidos y su seguimiento.</p>
        <NuxtLink to="/account/orders" class="inline-block mt-3 text-sm font-medium" :style="{ color: '#ff6f00' }">Ver pedidos →</NuxtLink>
      </div>

      <button
        class="text-red-600 text-sm font-medium hover:underline"
        @click="handleLogout"
      >
        Cerrar Sesión
      </button>
    </div>

    <AuthModal v-model="showAuthModal" />
  </div>
</template>

<script setup lang="ts">
const router = useRouter()
const { user, isLoggedIn, isVerified, logout, sendVerificationEmail, fetchUser, updateProfile } = useCustomerAuth()

const showAuthModal = ref(false)
const saving = ref(false)
const saveMessage = ref('')
const saveError = ref(false)

const form = reactive({
  name: '',
  email: '',
  phone: '',
  whatsapp: '',
  document_number: '',
  address: '',
  city: '',
  state: '',
  zipcode: '',
})

function fillForm() {
  form.name = user.value?.name || ''
  form.email = user.value?.email || ''
  form.phone = user.value?.phone || ''
  form.whatsapp = user.value?.whatsapp || ''
  form.document_number = user.value?.document_number || ''
  form.address = user.value?.address || ''
  form.city = user.value?.city || ''
  form.state = user.value?.state || ''
  form.zipcode = user.value?.zipcode || ''
}

async function saveProfile() {
  saving.value = true
  saveMessage.value = ''
  saveError.value = false
  try {
    await updateProfile({
      name: form.name,
      email: form.email,
      phone: form.phone,
      whatsapp: form.whatsapp,
      document_number: form.document_number,
      address: form.address,
      city: form.city,
      state: form.state,
      zipcode: form.zipcode,
    })
    saveMessage.value = 'Cambios guardados correctamente.'
  } catch {
    saveError.value = true
    saveMessage.value = 'No se pudieron guardar los cambios. Intenta de nuevo.'
  } finally {
    saving.value = false
  }
}

onMounted(async () => {
  if (import.meta.client) {
    await fetchUser()
    fillForm()
  }
})

watch(user, fillForm, { deep: true })

function handleResendVerification() {
  sendVerificationEmail()
  alert('Correo de verificación enviado. Revisa tu bandeja de entrada.')
}

async function handleLogout() {
  await logout()
  router.push('/')
}
</script>
