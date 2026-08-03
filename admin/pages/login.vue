<script setup lang="ts">
import { useGenerateImageVariant } from '@/@core/composable/useGenerateImageVariant'
import { themeConfig } from '@themeConfig'

import authV2LoginIllustrationBorderedDark from '@images/pages/auth-v2-login-illustration-bordered-dark.png'
import authV2LoginIllustrationBorderedLight from '@images/pages/auth-v2-login-illustration-bordered-light.png'
import authV2LoginIllustrationDark from '@images/pages/auth-v2-login-illustration-dark.png'
import authV2LoginIllustrationLight from '@images/pages/auth-v2-login-illustration-light.png'
import authV2LoginMaskDark from '@images/pages/auth-v2-login-mask-dark.png'
import authV2LoginMaskLight from '@images/pages/auth-v2-login-mask-light.png'

definePageMeta({
  layout: 'blank',
  unauthenticatedOnly: true,
})

const authThemeImg = useGenerateImageVariant(
  authV2LoginIllustrationLight,
  authV2LoginIllustrationDark,
  authV2LoginIllustrationBorderedLight,
  authV2LoginIllustrationBorderedDark,
  true)

const authThemeMask = useGenerateImageVariant(authV2LoginMaskLight, authV2LoginMaskDark)

const isPasswordVisible = ref(false)

const route = useRoute()

const errors = ref<Record<string, string | undefined>>({
  email: undefined,
  password: undefined,
})

const credentials = ref({
  email: 'admin',
  password: 'admin',
})

const rememberMe = ref(false)

async function login() {
  const { signIn, data } = useAuth()
  const response = await signIn('credentials', {
    callbackUrl: '/',
    redirect: false,
    ...credentials.value,
  })

  if (response && !response.ok) {
    try {
      const apiError = JSON.parse(response.error as string)
      errors.value = apiError.data as Record<string, string | undefined>
    } catch {
      errors.value = { email: 'Credenciales inválidas' }
    }
    return
  }

  errors.value = {}

  const user = data.value?.user
  if (!user) return

  useCookie<any>('userData').value = user

  const rules = user.abilityRules || [
    { action: 'read', subject: 'all' },
    { action: 'create', subject: 'all' },
    { action: 'update', subject: 'all' },
    { action: 'delete', subject: 'all' },
  ]
  useCookie<any[]>('userAbilityRules').value = rules

  try {
    const { useAbility } = await import('@/plugins/casl/composables/useAbility')
    const ability = useAbility()
    ability.update(rules)
  } catch {}

  navigateTo(route.query.to ? String(route.query.to) : '/', { replace: true })
}
</script>

<template>
  <NuxtLink to="/">
    <div class="auth-logo app-logo">
      <VNodeRenderer :nodes="themeConfig.app.logo" />
      <h1 class="app-logo-title">
        {{ themeConfig.app.title }}
      </h1>
    </div>
  </NuxtLink>

  <VRow
    no-gutters
    class="auth-wrapper"
  >
    <VCol
      md="8"
      class="d-none d-md-flex align-center justify-center position-relative"
    >
      <div class="d-flex align-center justify-center pa-10">
        <img
          :src="authThemeImg"
          class="auth-illustration w-100"
          alt="auth-illustration"
        >
      </div>
      <VImg
        :src="authThemeMask"
        class="d-none d-md-flex auth-footer-mask"
        alt="auth-mask"
      />
    </VCol>

    <VCol
      cols="12"
      md="4"
      class="auth-card-v2 d-flex align-center justify-center"
      style="background-color: rgb(var(--v-theme-surface));"
    >
      <VCard
        flat
        :max-width="500"
        class="mt-12 mt-sm-0 pa-5 pa-lg-7"
      >
        <VCardText>
          <h4 class="text-h4 mb-1">
            Bienvenido a <span class="text-capitalize">{{ themeConfig.app.title }}!</span>
          </h4>
          <p class="mb-0">
            Inicia sesión para acceder al panel de administración
          </p>
        </VCardText>

        <VCardText>
          <VAlert
            color="primary"
            variant="tonal"
          >
            <p class="text-caption mb-2 text-primary">
              Email: <strong>admin@ferreteria.com</strong> / Pass: <strong>admin123</strong>
            </p>
          </VAlert>
        </VCardText>

        <VCardText>
          <VForm @submit.prevent="login">
            <VRow>
              <VCol cols="12">
                <VTextField
                  v-model="credentials.email"
                  label="Usuario o email"
                  placeholder="admin"
                  type="text"
                  autofocus
                  :error-messages="errors.email"
                />
              </VCol>

              <VCol cols="12">
                <VTextField
                  v-model="credentials.password"
                  label="Contraseña"
                  placeholder="············"
                  :type="isPasswordVisible ? 'text' : 'password'"
                  autocomplete="password"
                  :error-messages="errors.password"
                  :append-inner-icon="isPasswordVisible ? 'ri-eye-off-line' : 'ri-eye-line'"
                  @click:append-inner="isPasswordVisible = !isPasswordVisible"
                />

                <div class="d-flex align-center flex-wrap justify-space-between my-6 gap-x-2">
                  <VCheckbox
                    v-model="rememberMe"
                    label="Recordarme"
                  />
                  <NuxtLink
                    class="text-primary"
                    :to="{ name: 'forgot-password' }"
                  >
                    ¿Olvidaste tu contraseña?
                  </NuxtLink>
                </div>

                <VBtn
                  block
                  type="submit"
                >
                  Ingresar
                </VBtn>
              </VCol>
            </VRow>
          </VForm>
        </VCardText>
      </VCard>
    </VCol>
  </VRow>
</template>

<style lang="scss">
@use "@core/scss/template/pages/page-auth";
</style>
