<script setup lang="ts">
import { site } from '~/utils/site'

definePageMeta({ layout: 'legal' })
usePageSeo({
  title: 'Privacy Policy | EpochWeave AI Automation Agency',
  description: 'EpochWeave privacy policy: how we collect, use, and protect your data, your rights under GDPR, and how to contact us about your information.',
  path: '/privacy'
})
const { privacyEmail } = useBooking()
</script>

<template>
  <div class="prose prose--numbered">
    <h1>Privacy Policy</h1>
    <p>Effective Date: July 1, 2026 · Last Updated: December 17, 2026</p>
    <p>EpochWeave ("we," "us," "our"), operated by {{ site.ownerName }} as a sole proprietor based in Nairobi, Kenya, is committed to protecting your personal information and being transparent about how we use it. This policy applies to all visitors of www.epochweave.com and anyone who engages with our services.</p>
    <h2>Information We Collect</h2>
    <h3>Information you provide directly:</h3>
    <ul>
      <li>Name and email address, and phone number if you give one (via contact form or booking)</li>
      <li>Company name and business details</li>
      <li>Information shared during discovery calls and project discussions</li>
      <li>Sample documents, questions, recordings or records you share for a free test run</li>
      <li>Payment details (processed securely by our payment providers — we never store card details)</li>
    </ul>
    <h3>Information collected automatically:</h3>
    <ul>
      <li>Pages visited and time spent on our website</li>
      <li>Browser type, device type, and approximate location</li>
      <li>Referral source (how you found our website)</li>
    </ul>
    <h3>Information from third-party tools:</h3>
    <ul>
      <li>Booking details from Cal.com when you schedule a call</li>
      <li>Communication history from email exchanges</li>
    </ul>
    <h2>How We Use Your Information</h2>
    <p>We use your information to:</p>
    <ul>
      <li>Respond to inquiries and deliver our services</li>
      <li>Send project updates, invoices, and service-related communications</li>
      <li>Schedule and prepare for discovery calls</li>
      <li>Improve our website and understand how visitors use it</li>
      <li>Meet our legal and financial record-keeping obligations</li>
    </ul>
    <p>Test material is used only to produce your test results. We ask you to remove personal and customer names before sending them, we do not use them to train AI models, and we delete our copies within 30 days of sending your results, or sooner if you ask.</p>
    <p>We do not use your information for unsolicited marketing without your explicit consent.</p>
    <h2>Legal Basis for Processing (GDPR)</h2>
    <p>For clients and contacts in the EU or UK, we process your data under the following legal bases:</p>
    <ul>
      <li><strong>Contract performance</strong> — to deliver services you have engaged us for</li>
      <li><strong>Legitimate interest</strong> — to follow up on inquiries and maintain business records</li>
      <li><strong>Legal obligation</strong> — to comply with financial and tax record-keeping requirements</li>
      <li><strong>Consent</strong> — for any marketing communications you have opted into</li>
    </ul>
    <h2>Third Parties We Share Data With</h2>
    <p>We use the following trusted third-party tools to operate our business. Each is bound by their own privacy policies:</p>
    <table>
      <thead>
        <tr>
          <th>Tool</th>
          <th>Purpose</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>Cal.com</td><td>Booking and scheduling</td></tr>
        <tr><td>Wise / Flutterwave</td><td>Payment processing</td></tr>
        <tr><td>Google Workspace</td><td>Email and communication</td></tr>
        <tr><td>n8n</td><td>Workflow automation (self-hosted)</td></tr>
        <tr><td>Anthropic, OpenAI, or another AI provider named in your proposal</td><td>Running tests and AI features</td></tr>
        <tr><td>Notion / Google Drive</td><td>Project documentation</td></tr>
      </tbody>
    </table>
    <p>We do not sell, rent, or trade your personal information to any third party for marketing purposes. Ever.</p>
    <h2>Data Retention</h2>
    <ul>
      <li><strong>Active clients</strong> — for the duration of our engagement plus 7 years (for financial records)</li>
      <li><strong>Inquiries that did not convert</strong> — up to 2 years from last contact</li>
      <li><strong>Website analytics data</strong> — up to 26 months</li>
    </ul>
    <p>You may request deletion of your data at any time (see Section 7).</p>
    <h2>International Data Transfers</h2>
    <p>EpochWeave is based in Kenya. If you are located in the EU or UK, your data is transferred internationally when we process it. We take reasonable steps to ensure your data is handled securely and in line with applicable data protection law, including GDPR, when transferred outside your region.</p>
    <h2>Your Rights</h2>
    <p>Depending on your location, you may have the right to access, correct, delete, object to processing, or receive a portable copy of your data. To exercise any of these rights, email us at <a :href="`mailto:${privacyEmail}`">{{ privacyEmail }}</a>. We will respond within 30 days.</p>
    <h2>AI Processing</h2>
    <p>Test material, and data handled by the systems we build, may be sent to an AI provider through its business API. Under their current terms, Anthropic and OpenAI do not use API data to train their models by default. They normally keep it for up to 30 days, and longer in some cases, such as abuse investigations or legal requirements.</p>
    <p>When a system runs on your own provider account, that provider handles the data under its contract with you, and you control the account's settings. We process your customers' data only on your instructions.</p>
    <h2>Data Security</h2>
    <p>We take reasonable technical and organizational measures to protect your data, including encrypted communications, secure credential management, access controls, and self-hosted automation infrastructure where possible. No method of transmission over the internet is 100% secure. We will notify you promptly if we become aware of any breach affecting your data.</p>
    <h2>Cookies</h2>
    <p>Our website uses minimal cookies: essential cookies required for the site to work, and anonymized analytics cookies to understand how visitors use our site. You can control cookie settings through your browser.</p>
    <h2>Children's Privacy</h2>
    <p>Our services are intended for businesses and professionals. We do not knowingly collect personal data from anyone under the age of 18.</p>
    <h2>Changes to This Policy</h2>
    <p>We may update this Privacy Policy from time to time. We will notify you of significant changes by posting a notice on our website or emailing active clients. The "Last Updated" date at the top reflects the most recent revision.</p>
    <h2>Contact</h2>
    <p>For privacy-related questions or to exercise your rights, contact us at <a :href="`mailto:${privacyEmail}`">{{ privacyEmail }}</a>.</p>
  </div>
</template>
