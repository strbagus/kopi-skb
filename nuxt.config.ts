export default defineNuxtConfig({
  compatibilityDate: '2025-05-01',
  devtools: { enabled: false },
  ssr: true,
  nitro: {
    preset: 'static'
  },
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      htmlAttrs: {
        lang: 'id'
      },
      title: 'Kopi SKB - Sak Karepe Bakul',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'Kopi SKB - Sak Karepe Bakul. Brewing manual coffee with Moka Pot and Filter Coffee in my free time.'
        },
        { property: 'og:title', content: 'Kopi SKB - Sak Karepe Bakul' },
        {
          property: 'og:description',
          content:
            'Just a small side hustle brewing manual coffee with Moka Pot and Filter Coffee in my free time.'
        },
        { property: 'og:type', content: 'website' },
        { name: 'apple-mobile-web-app-title', content: 'Kopi SKB' },
        { name: 'theme-color', content: '#faf8f3' }
      ],
      link: [
        { rel: 'icon', type: 'image/png', href: '/favicon-96x96.png', sizes: '96x96' },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'shortcut icon', href: '/favicon.ico' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        {
          rel: 'preconnect',
          href: 'https://fonts.gstatic.com',
          crossorigin: ''
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Kaushan+Script&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap'
        }
      ]
    }
  }
})
