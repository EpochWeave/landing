// Single source of truth for site-wide identity. Used by pages, legal copy,
// blog bylines, SEO tags, and nuxt.config (sitemap).
export const site = {
  name: 'EpochWeave',
  // Canonical origin. Always www, no trailing slash.
  url: 'https://www.epochweave.com',
  // Full legal name. Feeds the Terms, Privacy Policy, blog bylines and the About page.
  ownerName: 'Vincent Ndegwa',
  ownerRole: 'Founder, EpochWeave',
  location: 'Nairobi, Kenya',
  email: 'hello@epochweave.com',
  calLink: 'https://cal.com/epochweave/call-30',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61592023613388',
  logo: '/logos/logo-bg-none.png',
  // 1200x630 card shown when a page is shared
  shareImage: '/share.jpg',
  // The one call to action: same words on every button and on the form
  cta: 'Get a free test run'
}

export function absoluteUrl(path = '/'): string {
  if (/^https?:\/\//.test(path)) return path
  if (path === '/' || path === '') return `${site.url}/`
  return `${site.url}${path.startsWith('/') ? path : `/${path}`}`
}
