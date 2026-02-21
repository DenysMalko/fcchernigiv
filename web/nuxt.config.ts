import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
  modules: [
    '@nuxt/icon',
    '@bicou/nuxt-urql',
    '@vueuse/nuxt',
    '@nuxtjs/color-mode'
  ],
  typescript: {
    strict: true,
    typeCheck: true
  },
  postcss: {
    plugins: {
      'postcss-import': {},
      '@tailwindcss/postcss': {},
      autoprefixer: {}
    }
  },
  css: ['@/assets/css/main.css', '@/assets/css/custom.css'],
  runtimeConfig: {
    public: {
      graphql: process.env.GRAPHQL_URL || 'http://localhost:8090/graphql',
    },
  },
  urql: {
    endpoint: process.env.GRAPHQL_URL || 'http://localhost:8090/graphql'
  },
  devtools: { enabled: true },
  app: {
    head: {
      titleTemplate: '%s - ФК Чернiгiв',
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'preload', href: '/fonts/DINPro.woff2', as: 'font', type: 'font/woff2', crossorigin: '' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&display=swap' }
      ]
    }
  },
  colorMode: {
    preference: 'light',
    fallback: 'light',
    classSuffix: '',
    storageKey: 'theme'
  },
})
