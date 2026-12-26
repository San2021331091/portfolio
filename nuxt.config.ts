export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  pages: true,
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      titleTemplate: '%s · Santosh Saha',
      meta: [
        { name: 'description', content: 'Santosh Saha — full-stack app & web developer building modern mobile and web experiences with Flutter, Vue, Nuxt, NestJS and AI.' },
        { name: 'theme-color', content: '#05070f' },
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: 'Santosh Saha — Full-Stack Developer' },
        { property: 'og:description', content: 'Modern mobile & web applications, AI products and creative digital experiences.' },
      ],
    },
  },
  components: true,
  modules: [
    '@nuxtjs/tailwindcss',
    '@vueuse/motion/nuxt'
  ],
  nitro: {
    preset: 'node-server'
  },
  runtimeConfig: {
    openRouterApiKey: process.env.NUXT_OPENROUTER_API_KEY || process.env.NUXT_OPEN_ROUTER_API_KEY || '',
    groqApiKey: process.env.NUXT_GROQ_API_KEY || process.env.GROQ_API_KEY || '',
    blogsStorageFile: process.env.NUXT_BLOGS_STORAGE_FILE || '',
    public: {
      EMAILJS_SERVICE_ID: process.env.NUXT_EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID: process.env.NUXT_EMAILJS_TEMPLATE_ID,
      EMAILJS_PUBLIC_KEY: process.env.NUXT_EMAILJS_PUBLIC_KEY,
    }
  }
})
