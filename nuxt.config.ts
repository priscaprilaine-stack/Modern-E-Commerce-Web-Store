// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css', '~/assets/css/animations.css'],

  // Adresse de l'API Strapi. Surchargeable avec la variable NUXT_PUBLIC_STRAPI_URL.
  runtimeConfig: {
    public: {
      strapiUrl: 'http://localhost:1337/api',
    },
  },

  app: {
    head: {
      htmlAttrs: { lang: 'fr' },
      title: 'Atelier Nord | Boutique en ligne',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Atelier Nord, une boutique en ligne premium : vêtements, accessoires, chaussures et électronique sélectionnés avec soin.' },
        { name: 'theme-color', content: '#0a0a0a' },
        { property: 'og:site_name', content: 'Atelier Nord' },
        { property: 'og:type', content: 'website' },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&display=swap' },
      ],
    },
  },
})
