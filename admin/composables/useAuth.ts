import type { AxiosInstance } from 'axios'
import type { Ref } from 'vue'

interface User {
  id: number
  name: string
  email: string
  avatar?: string | null
  role?: string
  abilityRules?: any[]
}

interface SessionData {
  user: User
  expires?: string
}

export function useApi(): AxiosInstance {
  const { $api } = useNuxtApp()
  return $api as AxiosInstance
}

export function useAuth() {
  const token = useCookie('auth-token', {
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 60 * 60 * 24 * 7,
  })
  const userData = useCookie<any>('userData', {
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 60 * 60 * 24 * 7,
  })

  const status = computed<'authenticated' | 'unauthenticated' | 'loading'>(() => {
    if (token.value && userData.value) return 'authenticated'
    if (token.value && !userData.value) return 'loading'
    return 'unauthenticated'
  })

  const data = computed<SessionData | null>(() => {
    if (!userData.value) return null
    return { user: userData.value }
  })

  async function signIn(provider: string, options?: { callbackUrl?: string; redirect?: boolean; email?: string; password?: string }) {
    const api = useApi()
    try {
      const response = await api.post('/auth/login', {
        email: options?.email,
        password: options?.password,
      })
      const responseData = response.data.data
      token.value = responseData.token
      userData.value = responseData.user

      try {
        const ability = useNuxtApp().vueApp.config.globalProperties.$ability
        if (ability) ability.update(responseData.user.abilityRules || [])
      } catch {}

      if (options?.callbackUrl) {
        navigateTo(options.callbackUrl, { replace: true })
      }

      return { ok: true, error: null }
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Credenciales inválidas'
      const errorData = err.response?.data?.errors || { email: [errorMessage] }
      const error = new Error(errorMessage)
      ;(error as any).data = errorData
      return { ok: false, error: JSON.stringify(error) }
    }
  }

  async function signOut(options?: { redirect?: boolean; callbackUrl?: string }) {
    const api = useApi()
    try {
      await api.post('/auth/logout')
    } catch {
      // ignore errors on logout
    }
    token.value = null
    userData.value = null

    if (options?.redirect !== false) {
      navigateTo(options?.callbackUrl || '/login', { replace: true })
    }
  }

  async function getSession(): Promise<SessionData | null> {
    if (!token.value) return null
    const api = useApi()
    try {
      const response = await api.get('/auth/me')
      const user = response.data.data
      userData.value = user

      try {
        const ability = useNuxtApp().vueApp.config.globalProperties.$ability
        if (ability) ability.update(user.abilityRules || [])
      } catch {}

      return { user }
    } catch {
      token.value = null
      userData.value = null
      return null
    }
  }

  return { signIn, signOut, getSession, status, data, token }
}
