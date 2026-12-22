const siteUrl = 'https://kopiskb.strbagus.com'
const ogImage = `${siteUrl}/images/og-image.png`
const seoDescription =
  'Kopi SKB - Sak Karepe Bakul. Hobi nyeduh kopi manual pakai Moka Pot dan Filter Coffee pas waktu luang.'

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
        { name: 'description', content: seoDescription },
        { property: 'og:site_name', content: 'Kopi SKB' },
        { property: 'og:title', content: 'Kopi SKB - Sak Karepe Bakul' },
        { property: 'og:description', content: seoDescription },
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: `${siteUrl}/` },
        { property: 'og:locale', content: 'id_ID' },
        { property: 'og:locale:alternate', content: 'en_US' },
        { property: 'og:image', content: ogImage },
        { property: 'og:image:type', content: 'image/png' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:image:alt', content: 'Logo Kopi SKB - Moka Pot dan Filter Coffee' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'Kopi SKB - Sak Karepe Bakul' },
        { name: 'twitter:description', content: seoDescription },
        { name: 'twitter:image', content: ogImage },
        { name: 'apple-mobile-web-app-title', content: 'Kopi SKB' },
        { name: 'theme-color', content: '#faf8f3' }
      ],
      link: [
        { rel: 'canonical', href: `${siteUrl}/` },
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
      ],
      script: [
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'Kopi SKB',
            alternateName: 'Sak Karepe Bakul',
            url: `${siteUrl}/`,
            description: seoDescription,
            inLanguage: ['id', 'en']
          })
        }
      ]
    }
  }
})
