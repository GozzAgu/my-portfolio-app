export default defineNuxtConfig({
  modules: ['@nuxt/ui', 'nuxt-icons',],
  // Dark only. The key differs from the old toggle's, so a saved "light" choice is ignored.
  colorMode: {
    preference: 'dark',
    fallback: 'dark',
    storageKey: 'franklin-dark-only',
  },
  app: {
    head: {
      htmlAttrs: { class: 'dark' },
      meta: [
        { name: 'color-scheme', content: 'dark' },
        { name: 'theme-color', content: '#0b0d12' },
      ],
    },
  },
  compatibilityDate: '2025-02-07',
})