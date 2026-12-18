<script setup lang="ts">
import { mainNavItems, navItemTo } from '~/utils/navigation'
import { services } from '~/utils/services'
import { solutions } from '~/utils/solutions'
import { site } from '~/utils/site'

const route = useRoute()
const onHome = route.path === '/'
const contactHref = route.path === '/404' ? '/#contact' : '#contact'
const isCurrent = (path?: string) => path && route.path.startsWith(path) ? 'page' : undefined
</script>

<template>
  <header class="nav nav--centre">
    <div class="wrap nav__bar">
      <a class="skip-link" href="#top">Skip to content</a>
      <SiteLogo />
      <nav class="nav__links" aria-label="Main">
        <div class="nav__item">
          <a class="nav__link" :href="onHome ? '#solutions' : '/#solutions'" :aria-current="isCurrent('/solutions') ?? isCurrent('/services')">Solutions <svg class="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" /></svg></a>
          <div class="nav__menu">
            <div class="wrap grid">
              <div class="menu-col span-4">
                <p class="t-label">Solutions</p>
                <a v-for="solution in solutions" :key="solution.slug" :href="`/solutions/${solution.slug}`">{{ solution.name }}<span>{{ solution.short }}</span></a>
              </div>
              <div class="menu-col span-4">
                <p class="t-label">Services</p>
                <a v-for="service in services" :key="service.slug" :href="`/services/${service.slug}`">{{ service.name }}<span>{{ service.short }}</span></a>
                <a href="/about">About EpochWeave<span>Who builds your system</span></a>
              </div>
              <a class="menu-card span-4 start-9" href="/blog/automate-purchase-order-entry">
                <div class="panel"><img class="frame__img" src="/images/photos/admin-backlog-800.webp" alt="A person at a desk, head in hand, with a laptop and an old telephone" width="800" height="533" loading="lazy" data-source="stand-in" data-subject="admin backlog"></div>
                <span class="t-card">How to automate purchase order entry</span>
                <span class="t-small muted">A guide from the blog</span>
              </a>
            </div>
          </div>
        </div>
        <div v-for="item in mainNavItems" :key="item.label" class="nav__item">
          <a class="nav__link" :href="navItemTo(item, onHome)" :aria-current="isCurrent(item.path)">{{ item.label }}</a>
        </div>
      </nav>
      <div class="nav__actions">
        <a class="btn btn--primary" :href="contactHref">{{ site.cta }}</a>
      </div>
      <button class="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
        <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" /></svg>
      </button>
    </div>
  </header>
</template>
