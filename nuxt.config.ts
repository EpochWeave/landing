import { copyFileSync } from 'node:fs'
import { join } from 'node:path'
import { getBlogPosts } from './app/utils/blog'
import { services } from './app/utils/services'
import { solutions } from './app/utils/solutions'
import { site } from './app/utils/site'

const blogRoutes = getBlogPosts().map(post => `/blog/${post.slug}`)
const serviceRoutes = services.map(service => `/services/${service.slug}`)
const solutionRoutes = solutions.map(solution => `/solutions/${solution.slug}`)

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  modules: ['@nuxtjs/sitemap'],
  runtimeConfig: {
    public: {
      // NUXT_PUBLIC_CONTACT_API_URL. Read at build time: every page is prerendered.
      contactApiUrl: ''
    }
  },
  // The site ships as plain HTML. Interaction (nav, tabs, forms, motion) comes from
  // the design kit in public/assets and public/js, so Vue never hydrates the page.
  // Don't rely on client-side Vue (ref, onMounted) inside components.
  features: {
    noScripts: true
  },
  // Every route is prerendered to static HTML on both `nuxt build` and `nuxt generate`.
  routeRules: {
    '/**': { prerender: true }
  },
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/', '/404', '/sitemap.xml', ...serviceRoutes, ...solutionRoutes, ...blogRoutes],
      failOnError: true
    }
  },
  hooks: {
    // Static hosts serve /404.html for unknown addresses. Nuxt writes an empty shell
    // there, so replace it with the prerendered page from app/pages/404.vue.
    'nitro:init'(nitro) {
      nitro.hooks.hook('prerender:done', () => {
        const { publicDir } = nitro.options.output
        copyFileSync(join(publicDir, '404', 'index.html'), join(publicDir, '404.html'))
      })
    }
  },
  site: {
    url: site.url,
    name: site.name,
    trailingSlash: false
  },
  sitemap: {
    exclude: ['/404'],
    urls: () => getBlogPosts().map(post => ({
      loc: `/blog/${post.slug}`,
      lastmod: post.date
    }))
  }
})
