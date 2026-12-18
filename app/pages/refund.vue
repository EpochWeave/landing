<script setup lang="ts">
definePageMeta({ layout: 'legal' })
usePageSeo({
  title: 'Refund Policy | EpochWeave AI Automation Agency',
  description: 'EpochWeave refund policy: clear terms for one-off build fees and monthly care plans, plus how to cancel or request a refund.',
  path: '/refund'
})
const { email, website } = useBooking()
</script>

<template>
  <div class="prose prose--numbered">
    <h1>Refund Policy</h1>
    <p>Effective Date: July 1, 2026 · Last Updated: December 17, 2026</p>
    <p>EpochWeave is committed to delivering high-quality work and being transparent about our payment and refund practices.</p>
    <h2>Project Fees</h2>
    <p>All projects are priced on a fixed-fee basis agreed in writing before work begins.</p>
    <h3>Before work starts:</h3>
    <p>If you cancel your project before EpochWeave has commenced any work, your upfront payment will be refunded in full, minus any payment processing fees charged by our payment provider.</p>
    <h3>After work has started:</h3>
    <p>Once work has begun, the upfront payment (50% of the total project fee) is non-refundable. This covers the time, research, and resources already committed to your project.</p>
    <p>If EpochWeave is unable to deliver the agreed scope through our own fault, we will work with you to either complete the work or issue a partial refund proportional to the work not delivered.</p>
    <p>If what we deliver does not match the scope in your written proposal, we correct it at no extra charge.</p>
    <h2>Monthly Retainers</h2>
    <p>Monthly retainer fees cover active maintenance, monitoring, and support delivered during that billing period.</p>
    <ul>
      <li>Retainer fees are non-refundable for work already delivered in the current billing period</li>
      <li>You may cancel your retainer at any time with 30 days written notice</li>
      <li>No further charges will be made after the notice period ends</li>
    </ul>
    <h2>How to Request a Refund</h2>
    <p>To request a refund or raise a concern about your project, contact us at <a :href="`mailto:${email}`">{{ email }}</a>.</p>
    <p>Please include your name, company, project details, and the reason for your request. We will respond within 3 business days and work to resolve your concern fairly and promptly.</p>
    <h2>Disputes</h2>
    <p>If you are unhappy with an outcome and we cannot reach a resolution through direct communication, we are committed to good-faith mediation before any formal proceedings. We take every client concern seriously and will always work to find a fair outcome.</p>
    <h2>Contact</h2>
    <p>
      <a :href="`mailto:${email}`">{{ email }}</a> ·
      <a :href="website">{{ website }}</a>
    </p>
  </div>
</template>
