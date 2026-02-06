import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
  srcDir: 'src/',
  css: ['~/style.css'],
  modules: [],
  app: {
    head: {
      title: 'Todo App',
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }]
    }
  },
  vite: {
    // keep Vite config minimal; Nuxt integrates it
  }
})
