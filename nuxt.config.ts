export default defineNuxtConfig({
  modules: ['@nuxt/ui', 'nuxt-icons',],
  colorMode: {
    preference: 'light',
    fallback: 'light',
    storageKey: 'franklin-theme',
  },
  compatibilityDate: '2025-02-07',
})