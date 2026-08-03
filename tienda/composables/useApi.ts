import type { AxiosInstance } from 'axios'

export function useApi(): AxiosInstance {
  const { $api } = useNuxtApp()
  return $api as AxiosInstance
}

export function useSiteConfig() {
  return useState('site-config', () => ({
    name: 'Ferretería',
    logo: '',
    phone: '',
    email: '',
    address: '',
    social: {
      facebook: '',
      instagram: '',
      twitter: '',
    },
  }))
}