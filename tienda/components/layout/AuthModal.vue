<template>
  <Teleport to="body">
    <div v-if="modelValue && !showSuccess" class="fixed inset-0 z-50 flex items-center justify-center bg-black/50" @click.self="close">
      <div class="bg-white rounded-xl shadow-2xl w-full max-w-md mx-4 overflow-hidden">
        <div class="flex border-b">
          <button
            v-for="tab in tabs"
            :key="tab.key"
            class="flex-1 py-3 text-sm font-medium text-center transition-colors"
            :class="activeTab === tab.key ? 'border-b-2 text-orange-600' : 'text-gray-500 hover:text-gray-700'"
            :style="activeTab === tab.key ? { borderColor: hoverColor } : {}"
            @click="activeTab = tab.key"
          >
            {{ tab.label }}
          </button>
        </div>

        <div class="p-6">
          <div v-if="errorMsg" class="mb-4 p-3 bg-red-50 text-red-700 text-sm rounded-lg">{{ errorMsg }}</div>

          <!-- Login -->
          <form v-if="activeTab === 'login'" @submit.prevent="handleLogin">
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Correo electrónico</label>
                <input
                  v-model="loginForm.email"
                  type="email"
                  required
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                  placeholder="tu@correo.com"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Contraseña</label>
                <input
                  v-model="loginForm.password"
                  type="password"
                  required
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                  placeholder="••••••••"
                />
              </div>
              <button
                type="submit"
                :disabled="loading"
                class="w-full py-2.5 text-white font-medium rounded-lg transition-colors disabled:opacity-50"
                :style="{ backgroundColor: hoverColor }"
              >
                {{ loading ? 'Entrando...' : 'Iniciar Sesión' }}
              </button>
            </div>
          </form>

          <!-- Register -->
          <form v-if="activeTab === 'register'" @submit.prevent="handleRegister">
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Nombre completo</label>
                <input
                  v-model="registerForm.name"
                  type="text"
                  required
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                  placeholder="Tu nombre"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Correo electrónico</label>
                <input
                  v-model="registerForm.email"
                  type="email"
                  required
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                  placeholder="tu@correo.com"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Contraseña</label>
                <input
                  v-model="registerForm.password"
                  type="password"
                  required
                  minlength="8"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                  placeholder="Mínimo 8 caracteres"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Confirmar contraseña</label>
                <input
                  v-model="registerForm.passwordConfirmation"
                  type="password"
                  required
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                  placeholder="Repite la contraseña"
                />
              </div>
              <button
                type="submit"
                :disabled="loading"
                class="w-full py-2.5 text-white font-medium rounded-lg transition-colors disabled:opacity-50"
                :style="{ backgroundColor: hoverColor }"
              >
                {{ loading ? 'Creando cuenta...' : 'Crear Cuenta' }}
              </button>
            </div>
          </form>

          <!-- Social login -->
          <div class="mt-6">
            <div class="relative mb-4">
              <div class="absolute inset-0 flex items-center"><div class="w-full border-t border-gray-200"></div></div>
              <div class="relative flex justify-center text-sm"><span class="bg-white px-3 text-gray-500">O continúa con</span></div>
            </div>
            <div class="grid grid-cols-2 gap-3">
              <button
                type="button"
                class="flex items-center justify-center gap-2 px-4 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
                @click="socialLogin('google')"
              >
                <svg class="w-5 h-5" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
                Google
              </button>
              <button
                type="button"
                class="flex items-center justify-center gap-2 px-4 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
                @click="socialLogin('facebook')"
              >
                <svg class="w-5 h-5" viewBox="0 0 24 24"><path fill="#1877F2" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                Facebook
              </button>
            </div>
          </div>
        </div>

        <button
          class="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
          @click="close"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
      </div>
    </div>

    <div v-if="modelValue && showSuccess" class="fixed inset-0 z-50 flex items-center justify-center bg-black/50" @click.self="close">
      <div class="bg-white rounded-xl shadow-2xl w-full max-w-md mx-4 p-8 text-center">
        <svg class="w-16 h-16 mx-auto text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
        <h3 class="text-xl font-bold mt-4">{{ successTitle }}</h3>
        <p class="text-gray-500 mt-2">{{ successMessage }}</p>
        <button
          class="mt-6 px-6 py-2 text-white font-medium rounded-lg transition-colors"
          :style="{ backgroundColor: hoverColor }"
          @click="emit('register-success'); showSuccess = false; close()"
        >
          Cerrar
        </button>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
const props = defineProps<{ modelValue: boolean; hoverColor?: string }>()
const emit = defineEmits<{ 'update:modelValue': [v: boolean]; 'login-success': []; 'register-success': [] }>()

const router = useRouter()
const { login, register, getSocialLoginUrl } = useCustomerAuth()

const hoverColor = computed(() => props.hoverColor || '#ff6f00')

const tabs = [
  { key: 'login', label: 'Iniciar Sesión' },
  { key: 'register', label: 'Crear Cuenta' },
]
const activeTab = ref<'login' | 'register'>('login')
const loading = ref(false)
const errorMsg = ref('')

const loginForm = reactive({ email: '', password: '' })
const registerForm = reactive({ name: '', email: '', password: '', passwordConfirmation: '' })

const showSuccess = ref(false)
const successTitle = ref('')
const successMessage = ref('')

watch(() => props.modelValue, (v) => {
  if (v) {
    loginForm.email = ''
    loginForm.password = ''
    registerForm.name = ''
    registerForm.email = ''
    registerForm.password = ''
    registerForm.passwordConfirmation = ''
    errorMsg.value = ''
    activeTab.value = 'login'
    showSuccess.value = false
  }
})

function close() {
  emit('update:modelValue', false)
}

async function handleLogin() {
  loading.value = true
  errorMsg.value = ''
  try {
    await login(loginForm.email, loginForm.password)
    emit('login-success')
    close()
  } catch (e: any) {
    errorMsg.value = e?.response?.data?.message || e?.response?.data?.errors?.email?.[0] || 'Error al iniciar sesión'
  } finally {
    loading.value = false
  }
}

async function handleRegister() {
  if (registerForm.password !== registerForm.passwordConfirmation) {
    errorMsg.value = 'Las contraseñas no coinciden'
    return
  }
  loading.value = true
  errorMsg.value = ''
  try {
    await register(registerForm.name, registerForm.email, registerForm.password, registerForm.passwordConfirmation)
    successTitle.value = '¡Cuenta creada!'
    successMessage.value = 'Te hemos enviado un correo de verificación. Revisa tu bandeja de entrada para verificar tu cuenta.'
    showSuccess.value = true
  } catch (e: any) {
    const errors = e?.response?.data?.errors
    if (errors) {
      errorMsg.value = Object.values(errors).flat().join('. ')
    } else {
      errorMsg.value = e?.response?.data?.message || 'Error al registrarse'
    }
  } finally {
    loading.value = false
  }
}

function socialLogin(provider: 'google' | 'facebook') {
  window.location.href = getSocialLoginUrl(provider)
}
</script>
