<script setup lang="ts">
import { site } from '~/utils/site'

definePageMeta({ layout: 'legal' })
usePageSeo({
  title: 'Terms of Service | EpochWeave AI Automation Agency',
  description: 'EpochWeave terms of service covering build fees, payment terms, cancellations, intellectual property, and client responsibilities.',
  path: '/terms'
})
const { legalEmail, website } = useBooking()
</script>

<template>
  <div class="prose prose--numbered">
    <h1>Terms of Service</h1>
    <p>Effective Date: July 1, 2026 · Last Updated: December 17, 2026</p>
    <p>
      These Terms of Service govern the relationship between EpochWeave ("we," "us," "our") and any individual or
      business ("Client," "you") that engages our services. By booking a discovery call, signing a proposal, or
      making a payment, you agree to these Terms.
    </p>
    <p>
      EpochWeave is operated by {{ site.ownerName }} as a sole proprietor based in Nairobi, Kenya.
    </p>
    <h2>Services</h2>
    <p>EpochWeave provides the following services:</p>
    <ul>
      <li><strong>Workflow Automation</strong> — designing and building automated pipelines between your existing business tools</li>
      <li><strong>AI Integration</strong> — embedding artificial intelligence into your business workflows and operations</li>
      <li><strong>Custom Application Development</strong> — building internal tools, CRM systems, client portals, and bespoke software tailored to your business</li>
    </ul>
    <p>The specific scope, deliverables, timeline, and cost of each engagement are defined in a written proposal agreed upon by both parties before work begins.</p>
    <h2>Proposals and Agreements</h2>
    <p>All projects begin with a written proposal outlining: scope of work and deliverables, project timeline, total cost and payment schedule, and any assumptions or dependencies.</p>
    <p>Work does not begin until the proposal is accepted and the initial payment is received. Changes to scope after acceptance must be agreed in writing and may affect the timeline and cost.</p>
    <h2>Payment Terms</h2>
    <h3>Project Fees</h3>
    <ul>
      <li>50% of the total project fee is due before work begins</li>
      <li>The remaining 50% is due upon project delivery</li>
      <li>Invoices are issued in USD unless otherwise agreed</li>
    </ul>
    <h3>Monthly Retainer</h3>
    <ul>
      <li>Retainer fees are charged on the 1st of each month</li>
      <li>Retainers cover maintenance, monitoring, and ongoing support</li>
      <li>Retainer billing begins the month following project delivery</li>
    </ul>
    <h3>Late Payments</h3>
    <ul>
      <li>Invoices are due within 7 days of the issue date</li>
      <li>Work may be paused if payment is not received within 7 days of the due date</li>
      <li>EpochWeave reserves the right to suspend services until outstanding balances are settled</li>
    </ul>
    <h3>Payment Methods</h3>
    <p>Payments are accepted via bank transfer (USD, GBP, EUR) or card payment via secure payment link. Payment details are provided on each invoice.</p>
    <h2>Cancellation and Refunds</h2>
    <h3>Project Cancellations</h3>
    <ul>
      <li>If you cancel before work has begun, the upfront payment is refunded in full minus any transaction fees</li>
      <li>If you cancel after work has begun, the upfront payment is non-refundable and you will be invoiced for any work completed beyond that amount</li>
      <li>If EpochWeave cancels a project, a full refund of all payments made will be issued</li>
    </ul>
    <h3>Retainer Cancellations</h3>
    <ul>
      <li>Either party may cancel a retainer agreement with 30 days written notice</li>
      <li>Retainer fees already paid for the current billing period are non-refundable for work already delivered</li>
    </ul>
    <h2>Intellectual Property</h2>
    <p>Upon receipt of full payment, the Client owns all custom deliverables created specifically for their project, including automation workflows, custom application code, and documentation.</p>
    <p>EpochWeave retains ownership of pre-existing tools, frameworks, libraries, and methods used in the development process, as well as internal tools not specifically built for the Client's project. Third-party tools and APIs integrated remain subject to their respective terms.</p>
    <h2>Confidentiality</h2>
    <p>Both parties agree to keep confidential any proprietary information, business data, credentials, or trade secrets shared during the engagement. This obligation continues for 2 years after the engagement ends.</p>
    <p>EpochWeave will never share your business data, credentials, or systems access with third parties except where necessary to deliver the agreed services.</p>
    <h2>AI Providers and Your Credentials</h2>
    <p>Systems we build may send data to an AI provider such as Anthropic or OpenAI. Your proposal names each provider and says whose account is used.</p>
    <ul>
      <li><strong>Your account</strong>: you hold the contract with the provider, pay its usage charges directly, and control its data settings. You give us an API key made for the project, and you can revoke it at any time.</li>
      <li><strong>Our account</strong>: used for test runs, and for live systems only when your proposal says so. The provider's charges are set out in the proposal.</li>
    </ul>
    <p>We use your credentials only to deliver the agreed services, store them encrypted, and delete our copies when the engagement ends. AI output can contain errors. You are responsible for reviewing the items your system sends for approval.</p>
    <h2>Limitation of Liability</h2>
    <p>EpochWeave's total liability for any claim is limited to the amount paid by the Client in the 30 days preceding the claim.</p>
    <p>We are not liable for loss of revenue or profits, data loss caused by third-party tools, downtime in third-party platforms, or consequential, indirect, or incidental damages of any kind.</p>
    <h2>Client Responsibilities</h2>
    <p>To deliver services effectively, we require the Client to provide timely access to tools and accounts, designate a point of contact, review and provide feedback within agreed timeframes, and ensure they have the right to use all tools and data they provide to us.</p>
    <p>Delays caused by the Client may affect project timelines and are not the responsibility of EpochWeave.</p>
    <h2>Acceptable Use</h2>
    <p>Clients may not engage EpochWeave to build systems that violate any applicable law, facilitate spam or fraud, infringe intellectual property rights, or enable unauthorized access to data or systems.</p>
    <p>EpochWeave reserves the right to decline or terminate any engagement where the requested work conflicts with these principles.</p>
    <h2>Termination</h2>
    <p>Either party may terminate an engagement by providing 30 days written notice. Upon termination, the Client pays for all work completed, EpochWeave delivers all completed work and transfers any credentials, and both parties are released from future obligations.</p>
    <p>EpochWeave may terminate immediately and without notice if the Client breaches these Terms, fails to pay outstanding invoices, or engages in harmful or unlawful conduct.</p>
    <h2>Governing Law</h2>
    <p>These Terms are governed by the laws of Kenya. Any disputes will first be addressed through good-faith negotiation. If unresolved, disputes will be submitted to mediation before any legal proceedings are initiated.</p>
    <h2>Changes to These Terms</h2>
    <p>We may update these Terms from time to time. We will notify active Clients of material changes with at least 14 days notice via email. Continued engagement with our services after that date constitutes acceptance of the updated Terms.</p>
    <h2>Contact</h2>
    <p>For questions about these Terms, contact us at <a :href="`mailto:${legalEmail}`">{{ legalEmail }}</a> or visit <a :href="website">{{ website }}</a>.</p>
  </div>
</template>
