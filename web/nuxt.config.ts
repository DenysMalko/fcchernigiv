import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
  modules: [
    '@nuxtjs/tailwindcss',
    '@bicou/nuxt-urql',
    '@vueuse/nuxt',
  ],
  typescript: {
    strict: true,
    typeCheck: true
  },
  css: ['@@/assets/css/tailwind.css'],
  runtimeConfig: {
    public: {
      graphql: process.env.GRAPHQL_URL || 'http://localhost:8090/graphql',
    },
  },
  urql: {
    endpoint: process.env.GRAPHQL_URL || 'http://localhost:8090/graphql'
  },
  devtools: { enabled: true },
})
