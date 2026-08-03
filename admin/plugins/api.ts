import axios from 'axios'
import { defineNuxtPlugin } from 'nuxt/app'

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()
  const token = useCookie('auth-token')

  const api = axios.create({
    baseURL: config.public.apiBaseUrl,
    timeout: 15000,
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
  })

  api.interceptors.request.use((config) => {
    if (token.value) {
      config.headers.Authorization = `Bearer ${token.value}`
    }
    return config
  })

  api.interceptors.response.use(
    response => response,
    (error) => {
      if (error.response?.status === 401) {
        token.value = null
        navigateTo('/login')
      }
      return Promise.reject(error)
    },
  )

  return {
    provide: {
      api,
    },
  }
})
