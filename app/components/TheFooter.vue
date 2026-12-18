<script setup lang="ts">
import { services } from '~/utils/services'
import { solutions } from '~/utils/solutions'
import { site } from '~/utils/site'

const path = useRoute().path
const onHome = path === '/'
const contactHref = path === '/404' ? '/#contact' : '#contact'
const at = (id: string) => `${onHome ? '' : '/'}#${id}`
const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer closing footer--dark ground-inverse" aria-labelledby="close-h">
    <div class="wrap">
      <div class="closing__cta close--type">
        <div class="section-head">
          <h2 id="close-h">Show us one task that slows your team down</h2>
          <p>We test it on your real work, free. You see the results and a fixed price before you pay.</p>
        </div>
        <a class="btn btn--primary closing__btn" :href="contactHref">{{ site.cta }}<ArrowIcon /></a>
      </div>
      <div class="closing__links">
        <div class="grid">
          <div class="span-3 stack-4">
            <SiteLogo />
            <p class="footer__lede">AI agents and custom systems for orders, invoices and calls.</p>
          </div>
          <div class="span-3 footer__col">
            <h3>Solutions</h3>
            <ul>
              <li v-for="solution in solutions" :key="solution.slug"><a :href="`/solutions/${solution.slug}`">{{ solution.name }}</a></li>
            </ul>
          </div>
          <div class="span-3 footer__col">
            <h3>Services</h3>
            <ul>
              <li v-for="service in services" :key="service.slug"><a :href="`/services/${service.slug}`">{{ service.name }}</a></li>
              <li><a :href="at('pricing')">Pricing</a></li>
              <li><a :href="at('process')">Process</a></li>
            </ul>
          </div>
          <div class="span-3 footer__col">
            <h3>Company</h3>
            <ul>
              <li><a href="/about">About</a></li>
              <li><a href="/blog">Blog</a></li>
              <li><a :href="`mailto:${site.email}`">{{ site.email }}</a></li>
            </ul>
          </div>
        </div>
        <div class="footer__legal">
          <span class="footer__meta">&copy; {{ year }} {{ site.name }}  <a href="/privacy">Privacy</a>  <a href="/terms">Terms</a>  <a href="/refund">Refunds</a>  <a :href="site.facebookUrl" rel="noopener">Facebook</a></span>
          <a class="credits" href="/credits">Photographs via Wikimedia Commons. Product logos belong to their owners.</a>
        </div>
      </div>
    </div>
  </footer>
</template>
