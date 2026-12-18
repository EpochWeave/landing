<script setup lang="ts">
import { getBlogPosts } from '~/utils/blog'
import { getService } from '~/utils/services'
import { solutions } from '~/utils/solutions'
import { site, absoluteUrl } from '~/utils/site'

const service = getService(useRoute().params.slug as string)!
if (!service) throw createError({ statusCode: 404, statusMessage: 'Service not found', fatal: true })

const path = `/services/${service.slug}`
const related = solutions.filter(solution => service.solutions.includes(solution.slug))
const guides = getBlogPosts().filter(post => service.posts.includes(post.slug))

usePageSeo({ title: service.title, description: service.description, path })

useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          'name': service.name,
          'description': service.description,
          'url': absoluteUrl(path),
          'provider': { '@type': 'ProfessionalService', 'name': site.name, 'url': absoluteUrl('/') }
        },
        {
          '@type': 'FAQPage',
          'mainEntity': service.faq.map(({ q, a }) => ({ '@type': 'Question', 'name': q, 'acceptedAnswer': { '@type': 'Answer', 'text': a } }))
        },
        {
          '@type': 'BreadcrumbList',
          'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': absoluteUrl('/') },
            { '@type': 'ListItem', 'position': 2, 'name': service.name, 'item': absoluteUrl(path) }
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
      <header class="page__head">
        <h1>{{ service.h1 }}</h1>
        <p class="t-lead">{{ service.lead }}</p>
        <div class="btn-row">
          <a class="btn btn--primary" href="#contact">{{ site.cta }}<ArrowIcon /></a>
          <a class="btn btn--secondary" href="/#pricing">Compare prices</a>
        </div>
      </header>

      <div class="frame ground-inverse service__diagram"><div class="dg" :data-diagram="JSON.stringify(service.diagram)" /></div>

      <div class="suits">
        <div><h2>A good fit when</h2><p>{{ service.fit }}</p></div>
        <div><h2>Skip it when</h2><p>{{ service.notFit }}</p></div>
      </div>

      <div class="page__block">
        <h2>{{ service.buildsTitle }}</h2>
        <div class="page__cols">
          <div v-for="build in service.builds" :key="build.name"><h3>{{ build.name }}</h3><p>{{ build.text }}</p></div>
        </div>
      </div>

      <div class="page__block">
        <h2>See it working</h2>
        <ul class="posts">
          <li v-for="solution in related" :key="solution.slug"><a :href="`/solutions/${solution.slug}`"><span class="posts__meta muted">{{ solution.name }}</span><div><h3>{{ solution.h1 }}</h3><p class="muted">{{ solution.description }}</p></div></a></li>
        </ul>
      </div>

      <div class="page__block">
        <h2>Price and questions</h2>
        <div class="page__cols">
          <div><h3>What does it cost?</h3><p>{{ service.price }}</p></div>
          <div v-for="item in service.faq" :key="item.q"><h3>{{ item.q }}</h3><p>{{ item.a }}</p></div>
        </div>
      </div>

      <div v-if="guides.length" class="page__block">
        <h2>Guides on this</h2>
        <ul class="posts">
          <li v-for="post in guides" :key="post.slug"><a :href="`/blog/${post.slug}`"><span class="posts__meta muted">{{ post.readTime }}</span><div><h3>{{ post.title }}</h3><p class="muted">{{ post.description }}</p></div></a></li>
        </ul>
      </div>
    </div>
  </article>
  <ContactSection :service="service.slug" />
</template>
