<script setup lang="ts">
import { formatDate, getBlogPosts } from '~/utils/blog'

const posts = getBlogPosts()

usePageSeo({
  title: 'Blog: AI Automation Guides for Service Businesses | EpochWeave',
  description: 'Guides on workflow automation, AI integration and custom software for service businesses, written by EpochWeave.',
  path: '/blog'
})
</script>

<template>
  <article class="page">
    <div class="wrap">
      <header class="page__head">
        <h1>Automation guides for service businesses</h1>
        <p class="t-lead">How to automate follow-up, invoicing and admin, and when a custom system is worth building.</p>
      </header>
      <ul class="posts">
        <li v-for="post in posts" :key="post.slug">
          <a :href="`/blog/${post.slug}`">
            <span class="posts__meta muted"><time :datetime="post.date">{{ formatDate(post.date) }}</time><br>{{ post.readTime }}</span>
            <div><h2>{{ post.title }}</h2><p class="muted">{{ post.description }}</p></div>
          </a>
        </li>
      </ul>
    </div>
  </article>
  <ContactSection />
</template>
