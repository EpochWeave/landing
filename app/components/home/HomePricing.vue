<script setup lang="ts">
const plans = [
  {
    name: 'One workflow',
    who: 'Two tools joined by fixed rules. No AI needed.',
    price: '$297',
    after: 'No monthly commitment',
    icons: ['gmail', 'google-sheets'],
    action: 'Connect two tools',
    service: 'ai-automation',
    items: ['Delivered in 3 to 5 days', 'Hosting on a shared instance', 'Further workflows $250 to $400 each']
  },
  {
    name: 'AI agent',
    who: 'Orders, invoices, calls or questions, handled end to end.',
    price: 'From $1,500',
    after: 'Optional care plan from $350 a month',
    featured: true,
    icons: ['outlook', 'pdf', 'claude', 'quickbooks', 'slack'],
    action: 'Plan an AI agent',
    service: 'ai-automation',
    items: ['Free test run on your own work', 'Checks against your own records', 'Approval step for every exception']
  },
  {
    name: 'Custom system',
    who: 'The software your operation runs on, agents included.',
    price: 'From $3,000',
    after: 'Optional care plan from $500 a month',
    icons: ['ui-store', 'ui-package', 'ui-receipt', 'ui-truck'],
    action: 'Plan a custom system',
    service: 'custom-system',
    items: ['One queue for the whole team', 'Full history of every decision', 'You own the code and the data']
  }
]
</script>

<template>
  <section id="pricing" class="section" aria-labelledby="pricing-h">
    <div class="wrap">
      <div class="section-head">
        <h2 id="pricing-h">Pricing. <span class="muted">One fixed build fee, agreed in writing first.</span></h2>
      </div>
      <div class="grid pricing">
        <article v-for="plan in plans" :key="plan.name" class="card card--plan span-4" :class="{ 'is-featured': plan.featured }">
          <div class="pricing__top">
            <h3>{{ plan.name }}</h3>
            <span v-if="plan.featured" class="badge">Recommended</span>
          </div>
          <p>{{ plan.who }}</p>
          <div class="pricing__icons" aria-hidden="true"><span v-for="icon in plan.icons" :key="icon"><img :src="`/assets/icons/${icon}.svg`" alt="" width="24" height="24" loading="lazy"></span></div>
          <div class="price"><span class="t-stat">{{ plan.price }}</span><span class="t-small muted">build fee</span></div>
          <p class="pricing__after">{{ plan.after }}</p>
          <ul class="checks">
            <li v-for="item in plan.items" :key="item">{{ item }}</li>
          </ul>
          <a class="btn" :class="plan.featured ? 'btn--primary' : 'btn--secondary'" href="#contact" :data-service="plan.service">{{ plan.action }}</a>
        </article>
      </div>
      <p class="pricing__promise">You pay half to start and half on delivery. If what we build does not match the written proposal, we fix it free.</p>
    </div>
  </section>
</template>
