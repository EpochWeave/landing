<script setup lang="ts">
import { site, absoluteUrl } from '~/utils/site'
import { services } from '~/utils/services'
import { solutions } from '~/utils/solutions'

// Order matters: the kit first, then css/site.css with the brand tokens.
const styles = [
  'system.css', 'ui/cards.css', 'motion/motion.css', 'backgrounds/backgrounds.css', 'layout/layout.css', 'icons/icon.css',
  'ui/base.css', 'ui/chat/fragment.css', 'ui/notify/fragment.css', 'ui/toggles/fragment.css', 'ui/checklist/fragment.css', 'ui/window/fragment.css',
  'diagrams/diagram.css'
].map(file => `/assets/${file}`)

const modules = ['/js/contact.js', '/js/demos.js', '/assets/system.js', '/assets/motion/motion.js', '/assets/layout/layout.js', '/assets/diagrams/mount.js']

useHead({
  htmlAttrs: { 'lang': 'en', 'data-type': 'software', 'data-radius': 'soft', 'data-buttons': 'tonal', 'data-motion': '' },
  link: [
    { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
    { rel: 'apple-touch-icon', href: site.logo },
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
    { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Instrument+Sans:wdth,wght@75..100,400..700&family=DM+Mono:wght@400;500&display=swap' },
    ...[...styles, '/css/site.css', '/css/demos.css'].map(href => ({ rel: 'stylesheet' as const, href }))
  ],
  script: [
    // The hero's words wait for motion.js instead of flashing; both marks are safety nets.
    { innerHTML: `document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)` },
    { innerHTML: `document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)` },
    { src: '/assets/backgrounds/backgrounds.js' },
    ...modules.map(src => ({ type: 'module' as const, src, tagPosition: 'bodyClose' as const })),
    { async: true, src: 'https://www.googletagmanager.com/gtag/js?id=G-8PZVN3K78D' },
    { innerHTML: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-8PZVN3K78D');` },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'ProfessionalService',
            '@id': `${site.url}/#organization`,
            'name': site.name,
            'url': absoluteUrl('/'),
            'logo': absoluteUrl(site.logo),
            'image': absoluteUrl(site.shareImage),
            'description': 'AI agents and custom systems that handle orders, invoices, payments and calls.',
            'email': site.email,
            'founder': { '@type': 'Person', 'name': site.ownerName },
            'address': { '@type': 'PostalAddress', 'addressLocality': 'Nairobi', 'addressCountry': 'KE' },
            'areaServed': 'Worldwide',
            'sameAs': [site.facebookUrl],
            'hasOfferCatalog': {
              '@type': 'OfferCatalog',
              'name': 'Services',
              'itemListElement': [
                ...services.map(({ name, slug }) => ({ name, path: `/services/${slug}` })),
                ...solutions.map(({ h1, slug }) => ({ name: h1, path: `/solutions/${slug}` }))
              ].map(({ name, path }) => ({ '@type': 'Offer', 'itemOffered': { '@type': 'Service', name, 'url': absoluteUrl(path) } }))
            }
          },
          {
            '@type': 'WebSite',
            '@id': `${site.url}/#website`,
            'url': absoluteUrl('/'),
            'name': site.name,
            'publisher': { '@id': `${site.url}/#organization` }
          }
        ]
      })
    }
  ],
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
    { name: 'theme-color', content: '#ffffff' },
    { name: 'site-kind', content: 'software' },
    { name: 'page-type', content: 'software' },
    { property: 'og:site_name', content: site.name },
    { property: 'og:locale', content: 'en_US' },
    { name: 'twitter:card', content: 'summary_large_image' }
  ]
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
