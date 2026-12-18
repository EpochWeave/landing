<script setup lang="ts">
import { services } from '~/utils/services'
import { site } from '~/utils/site'

usePageSeo({
  title: 'About EpochWeave | AI Automation Studio in Nairobi',
  description: 'EpochWeave is a Nairobi studio that builds AI agents and custom systems for companies that handle orders, invoices and calls by hand.',
  path: '/about'
})
</script>

<template>
  <article class="page">
    <div class="wrap">
      <header class="page__head">
        <h1>A small AI automation studio in Nairobi</h1>
        <p class="t-lead">EpochWeave builds AI agents that read orders, invoices and calls, check them against a company's own records and do the typing. When no product fits, we build the system too.</p>
      </header>
      <img class="page__photo" src="/images/photos/nairobi-1600.webp" srcset="/images/photos/nairobi-800.webp 800w, /images/photos/nairobi-1600.webp 1600w" sizes="(min-width: 1440px) 1280px, 100vw" alt="The Nairobi skyline in daylight" width="1600" height="800" data-source="stand-in" data-subject="Nairobi">

      <div class="page__block">
        <h2>Who you work with</h2>
        <div class="page__cols">
          <div><h3>{{ site.ownerName }}, founder</h3><p>Vincent runs your test, writes the proposal and builds the system. The person who hears your problem is the one who fixes it.</p></div>
          <div><h3>A new company</h3><p>EpochWeave is new, so the demos on this site use invented companies and you will see no client logos. That is why the test run is free: judge us on your own work before you pay.</p></div>
        </div>
      </div>

      <div class="page__block">
        <h2>How we decide what to build</h2>
        <div class="page__cols">
          <div><h3>The tools you have come first</h3><p>If your ERP or accounts can already do it, we set that up and leave the custom code out.</p></div>
          <div><h3>A person approves what matters</h3><p>Prices, payments and anything a customer could dispute wait for a yes from your team.</p></div>
          <div><h3>You can leave with everything</h3><p>You get the documentation and you own what we build. Care plans are optional.</p></div>
          <div><h3>Some tasks should stay manual</h3><p>If a task is rare or changes every time, automating it costs more than doing it. We say so on the call.</p></div>
        </div>
      </div>

      <div class="page__block">
        <h2>What we build</h2>
        <ul class="posts">
          <li v-for="service in services" :key="service.slug"><a :href="`/services/${service.slug}`"><span class="posts__meta muted">{{ service.short }}</span><div><h3>{{ service.name }}</h3><p class="muted">{{ service.description }}</p></div></a></li>
        </ul>
      </div>
    </div>
  </article>
  <ContactSection />
</template>
