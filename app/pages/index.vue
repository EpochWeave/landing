<script setup lang="ts">
import { homeQuestions } from '~/utils/questions'

usePageSeo({
  title: 'AI Automation for Orders, Invoices and Calls | EpochWeave',
  description: 'AI agents that read orders, invoices and calls, check them against your records and post to your systems. See it work on your own tasks, free, before you pay.',
  path: '/'
})

useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      'mainEntity': homeQuestions.map(({ q, a }) => ({
        '@type': 'Question',
        'name': q,
        'acceptedAnswer': { '@type': 'Answer', 'text': a }
      }))
    })
  }]
})
</script>

<template>
  <HomeHero />
  <HomeSolutions />
  <HomeSystem />
  <HomeServices />
  <HomeIndustries />
  <HomeSavings />
  <HomeProcess />
  <HomePricing />
  <ContactSection />
  <HomeQuestions />
</template>
