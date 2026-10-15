import { defineNuxtConfig } from 'nuxt/config'

const graphqlHost = (() => {
  try {
    return new URL(process.env.GRAPHQL_URL || 'https://cms.fc.chernihiv.ua/graphql').hostname
  } catch {
    return 'localhost'
  }
})()

export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/image',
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
      graphql: process.env.GRAPHQL_URL || 'https://cms.fc.chernihiv.ua/graphql',
    },
  },
  urql: {
    endpoint: process.env.GRAPHQL_URL || 'https://cms.fc.chernihiv.ua/graphql'
  },
  image: {
    domains: [graphqlHost],
    format: ['webp', 'avif']
  },
  devtools: { enabled: true },
  app: {
    head: {
      titleTemplate: '%s - ФК Чернiгiв',
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'preload', href: '/fonts/BalemonoVariable-Regular.woff2', as: 'font', type: 'font/woff2', crossorigin: '' },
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
  nitro: {
    prerender: {
      routes: ['/', '/news', '/news/**', '/club/**', '/school', '/partners', '/partners/**', '/team/junior', '/media/**'],
      failOnError: false,
    },
  },
  routeRules: {
    '/': { ssr: false }
  },
  // routeRules: {
  //   '/news': { swr: 120 },
  //   '/news/**': { swr: 600 },
  //   '/club/**': { swr: 600 },
  //   '/school': { swr: 600 },
  //   '/school/**': { swr: 600 },
  //   '/partners': { swr: 600 },
  //   '/partners/**': { swr: 600 },
  //   '/team/junior': { swr: 600 },
  //   '/media/**': { swr: 600 }
  // },
  ssr: true
})
