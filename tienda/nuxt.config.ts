import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  app: {
    head: {
      titleTemplate: '%s | Ferretería',
      title: 'Ferretería',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { 'http-equiv': 'X-Content-Type-Options', content: 'nosniff' },
        { 'http-equiv': 'X-Frame-Options', content: 'DENY' },
        { 'http-equiv': 'X-XSS-Protection', content: '1; mode=block' },
        { 'http-equiv': 'Referrer-Policy', content: 'strict-origin-when-cross-origin' },
      ],
      link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
    },
  },

  css: ['~/assets/css/main.css'],

  runtimeConfig: {
    public: {
      apiBaseUrl: process.env.NUXT_PUBLIC_API_BASE_URL || 'http://localhost:8000/api/v1',
    },
  },

  components: {
    dirs: [
      { path: '~/components/layout', global: true },
      { path: '~/components', pathPrefix: false },
    ],
  },

  plugins: ['~/plugins/axios'],

  imports: {
    dirs: ['./composables'],
  },

  alias: {
    '@': fileURLToPath(new URL('.', import.meta.url)),
  },

  modules: ['@vueuse/nuxt', '@pinia/nuxt'],

  vite: {
    plugins: [tailwindcss()],
  },

  compatibilityDate: '2026-07-24',
})
