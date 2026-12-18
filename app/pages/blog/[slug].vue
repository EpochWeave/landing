<script setup lang="ts">
import { formatDate, getBlogPostBySlug, getBlogPosts } from '~/utils/blog'
import { getBlogPostHtml } from '~/utils/blogContent'
import { site, absoluteUrl } from '~/utils/site'

const route = useRoute()
const post = getBlogPostBySlug(route.params.slug as string)

if (!post) {
  throw createError({ statusCode: 404, statusMessage: 'Blog post not found', fatal: true })
}

const others = getBlogPosts().filter(other => other.slug !== post.slug).slice(0, 2)
const renderedContent = getBlogPostHtml(post.slug)

usePageSeo({
  title: post.title,
  description: post.description,
  path: `/blog/${post.slug}`,
  type: 'article',
  meta: [
    { property: 'article:published_time', content: post.date },
    { property: 'article:author', content: site.ownerName }
  ]
})

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
        author: { '@type': 'Person', name: site.ownerName },
        publisher: {
          '@type': 'Organization',
          name: site.name,
          logo: { '@type': 'ImageObject', url: absoluteUrl(site.logo) }
        }
      })
    }
  ]
})
</script>

<template>
  <article class="page">
    <div class="wrap">
      <header class="page__head">
        <p class="crumbs"><a href="/blog">Blog</a></p>
        <h1>{{ post!.title }}</h1>
        <p class="t-lead">{{ post!.description }}</p>
        <p class="muted">By {{ site.ownerName }}, <time :datetime="post!.date">{{ formatDate(post!.date) }}</time>. {{ post!.readTime }}.</p>
      </header>
      <!-- Our own markdown from app/assets/blog, rendered at build time -->
      <div class="prose" v-html="renderedContent" />
      <div class="page__block">
        <h2>More guides</h2>
        <ul class="posts">
          <li v-for="other in others" :key="other.slug"><a :href="`/blog/${other.slug}`"><span class="posts__meta muted">{{ other.readTime }}</span><div><h3>{{ other.title }}</h3><p class="muted">{{ other.description }}</p></div></a></li>
        </ul>
      </div>
    </div>
  </article>
  <ContactSection />
</template>
