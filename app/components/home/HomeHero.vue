<script setup lang="ts">
import { site } from '~/utils/site'

useHead({
  link: [
    { rel: 'stylesheet', href: '/css/solutions.css' },
    { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400..700&family=Caveat:wght@500&display=swap' }
  ],
  script: [{ type: 'module', src: '/js/scenes.js', tagPosition: 'bodyClose' }]
})
</script>

<template>
  <section class="hero hero--split" data-enter aria-labelledby="hero-h">
    <div class="wrap">
      <div class="hero-text grid hero__grid">
        <div class="hero__text span-5">
          <h1 id="hero-h">AI automation for orders, invoices and calls</h1>
          <p class="hero__lead">Our AI agents read what customers and suppliers send you, check it against your records and enter it in your systems. Your team decides the exceptions.</p>
          <div class="btn-row">
            <a class="btn btn--primary" href="#contact">{{ site.cta }}<ArrowIcon /></a>
            <a class="btn btn--secondary hero__second" href="#savings">Work out your savings</a>
          </div>
          <p class="hero__fact">An AI agent starts at $1,500. We test it on your own work first, free, so you see the results before you pay.</p>
        </div>
        <div class="hero__media hero__live span-7">
          <SolutionOrder />
        </div>
      </div>
    </div>
  </section>
</template>
