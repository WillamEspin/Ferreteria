export function useCustomerAuth() {
  const api = useApi()

  const token = useCookie('customer-token', {
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 60 * 60 * 24 * 7,
  })

  const user = useState<Record<string, any> | null>('customer-user', () => null)

  const isLoggedIn = computed(() => !!token.value && !!user.value)
  const isVerified = computed(() => !!user.value?.email_verified_at)

  async function fetchUser() {
    if (!token.value) {
      user.value = null
      return null
    }
    try {
      const res = await api.get('/auth/customer/me')
      user.value = res.data?.data || null
      return user.value
    } catch {
      token.value = null
      user.value = null
      return null
    }
  }

  async function login(email: string, password: string) {
    const res = await api.post('/auth/customer/login', { email, password })
    token.value = res.data.data.token
    user.value = res.data.data.customer
    return res.data.data
  }

  async function register(name: string, email: string, password: string, passwordConfirmation: string) {
    const res = await api.post('/auth/customer/register', {
      name,
      email,
      password,
      password_confirmation: passwordConfirmation,
    })
    token.value = res.data.data.token
    user.value = res.data.data.customer
    return res.data.data
  }

  async function logout() {
    try {
      await api.post('/auth/customer/logout')
    } catch {
      // ignore
    }
    token.value = null
    user.value = null
  }

  async function updateProfile(payload: Record<string, any>) {
    const res = await api.put('/customer/profile', payload)
    user.value = res.data.data
    return user.value
  }

  async function sendVerificationEmail() {
    await api.post('/auth/customer/verify-email/send')
  }

  function getSocialLoginUrl(provider: 'google' | 'facebook') {
    return `${useRuntimeConfig().public.apiBaseUrl}/auth/customer/social/${provider}`
  }

  if (import.meta.client && token.value) {
    fetchUser()
  }

  return {
    user,
    token,
    isLoggedIn,
    isVerified,
    fetchUser,
    login,
    register,
    logout,
    updateProfile,
    sendVerificationEmail,
    getSocialLoginUrl,
  }
}
