<script setup lang="ts">
import { SolutionCall, SolutionInvoice, SolutionKnowledge, SolutionOrder, SolutionPayments } from '#components'
import { getBlogPosts } from '~/utils/blog'
import { getService } from '~/utils/services'
import { getSolution, solutions } from '~/utils/solutions'
import { site, absoluteUrl } from '~/utils/site'

const solution = getSolution(useRoute().params.slug as string)!
if (!solution) throw createError({ statusCode: 404, statusMessage: 'Solution not found', fatal: true })

const path = `/solutions/${solution.slug}`
const visuals = { order: SolutionOrder, invoice: SolutionInvoice, call: SolutionCall, knowledge: SolutionKnowledge, payments: SolutionPayments }
// Each recording has its own typeface, loaded only on its page.
const fonts = { order: 'Inter:wght@400..700&family=Caveat:wght@500', invoice: 'Geist:wght@400..600&family=Caveat:wght@500', call: '', knowledge: 'Figtree:wght@400..600', payments: 'IBM+Plex+Sans:wght@400;500;600' }
const font = fonts[solution.demo]
const guides = getBlogPosts().filter(post => solution.posts.includes(post.slug))
const others = solutions.filter(other => other.slug !== solution.slug).slice(0, 3)
const price = getService(solution.service)!.price

usePageSeo({ title: solution.title, description: solution.description, path })

useHead({
  link: [
    { rel: 'stylesheet', href: '/css/solutions.css' },
    ...(font ? [{ rel: 'stylesheet' as const, href: `https://fonts.googleapis.com/css2?family=${font}&display=swap` }] : [])
  ],
  script: [{ type: 'module', src: '/js/scenes.js', tagPosition: 'bodyClose' }, {
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          'name': solution.h1,
          'serviceType': solution.name,
          'description': solution.description,
          'url': absoluteUrl(path),
          'provider': { '@id': `${site.url}/#organization` }
        },
        {
          '@type': 'FAQPage',
          'mainEntity': solution.faq.map(({ q, a }) => ({ '@type': 'Question', 'name': q, 'acceptedAnswer': { '@type': 'Answer', 'text': a } }))
        },
        {
          '@type': 'BreadcrumbList',
          'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': absoluteUrl('/') },
            { '@type': 'ListItem', 'position': 2, 'name': solution.name, 'item': absoluteUrl(path) }
          ]
        }
      ]
    })
  }]
})
</script>

<template>
  <article class="page">
    <div class="wrap">
      <header class="sol">
        <div class="sol__text">
          <h1>{{ solution.h1 }}</h1>
          <div>
            <p class="t-lead">{{ solution.lead }}</p>
            <div class="btn-row"><a class="btn btn--primary" href="#contact">{{ site.cta }}<ArrowIcon /></a></div>
          </div>
        </div>
        <component :is="visuals[solution.demo]" />
      </header>

      <div class="page__block">
        <h2>How it works</h2>
        <ol class="sol__steps">
          <li v-for="(step, i) in solution.steps" :key="step.name"><span class="process__n">{{ i + 1 }}</span><div><h3>{{ step.name }}</h3><p>{{ step.text }}</p></div></li>
        </ol>
      </div>

      <div class="page__block sol__checks">
        <h2>{{ solution.checksTitle }}</h2>
        <ul class="checks"><li v-for="check in solution.checks" :key="check">{{ check }}</li></ul>
      </div>

      <div class="page__block suits">
        <div><h2>The free test run</h2><p>{{ solution.test }}</p></div>
        <div v-if="solution.fact"><h2>{{ solution.fact.title }}</h2><p>{{ solution.fact.text }}</p><p class="sol__source"><a class="link" :href="solution.fact.href" rel="noopener">{{ solution.fact.source }}</a></p></div>
        <div v-else><h2>What it costs</h2><p>{{ price }}</p></div>
      </div>

      <div class="page__block">
        <h2>Works with</h2>
        <ul class="sol__tools"><li v-for="[icon, name] in solution.tools" :key="name"><img :src="`/assets/icons/${icon}.svg`" alt="" width="24" height="24" loading="lazy">{{ name }}</li></ul>
      </div>

      <div class="page__block">
        <h2>Price and questions</h2>
        <div class="page__cols">
          <div><h3>What does it cost to build?</h3><p>{{ price }}</p></div>
          <div v-for="item in solution.faq" :key="item.q"><h3>{{ item.q }}</h3><p>{{ item.a }}</p></div>
        </div>
      </div>

      <div class="page__block">
        <h2>More to read</h2>
        <ul class="posts">
          <li v-for="post in guides" :key="post.slug"><a :href="`/blog/${post.slug}`"><span class="posts__meta muted">Guide, {{ post.readTime }}</span><div><h3>{{ post.title }}</h3><p class="muted">{{ post.description }}</p></div></a></li>
          <li v-for="other in others" :key="other.slug"><a :href="`/solutions/${other.slug}`"><span class="posts__meta muted">Solution</span><div><h3>{{ other.h1 }}</h3><p class="muted">{{ other.description }}</p></div></a></li>
        </ul>
      </div>
    </div>
  </article>
  <ContactSection :service="solution.service" />
</template>
