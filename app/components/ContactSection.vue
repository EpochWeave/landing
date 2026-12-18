<script setup lang="ts">
import { services } from '~/utils/services'
import { site } from '~/utils/site'

const props = defineProps<{ service?: string }>()
const { contactApiUrl } = useRuntimeConfig().public

// Values match ContactService in types/contact.ts
const options = [
  ...services.map(({ slug, name }) => ({ value: slug === 'custom-systems' ? 'custom-system' : slug, label: name })),
  { value: 'unsure', label: 'Not sure yet' }
]
const selected = props.service === 'custom-systems' ? 'custom-system' : props.service ?? 'unsure'
</script>

<template>
  <section id="contact" class="section contact" aria-labelledby="contact-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-5 contact__text">
          <h2 id="contact-h">Get a free test run on your own work</h2>
          <p class="t-lead">Name one task that takes too much time. {{ site.ownerName }}, who builds every project, replies by email to plan a small test with you. You see the results, then a fixed proposal like this one.</p>
          <div class="ui ui-panel proposal" role="img" aria-label="A sample proposal for moving emailed orders into QuickBooks, with scope, approval step and build fee">
            <div class="ui-head" aria-hidden="true"><div class="ui-title">Orders to QuickBooks</div><span class="ui-spacer" /><div class="ui-meta">Sample</div></div>
            <dl class="proposal__rows" aria-hidden="true">
              <div><dt>Scope</dt><dd>Read orders, match SKUs, check price and stock, draft the sales order</dd></div>
              <div><dt>Approval</dt><dd>Every order for the first month</dd></div>
              <div><dt>Build fee</dt><dd>$1,500, fixed</dd></div>
            </dl>
          </div>
          <p class="contact__alt">Rather talk first? <a class="link" :href="site.calLink" rel="noopener">Book a 30-minute call</a></p>
        </div>
        <div class="span-7 start-6 contact__panel">
          <form class="form" data-contact :action="`mailto:${site.email}`" method="post" enctype="text/plain" :data-endpoint="contactApiUrl || undefined" data-sent="Your request is in. We reply by email to plan the test with you." :data-failed="`Not sent: the connection failed. Your words are still here. Try again, or write to ${site.email}.`" novalidate>
            <div class="field">
              <label for="f-name">Name</label>
              <input id="f-name" name="name" type="text" autocomplete="name" maxlength="100" required aria-describedby="f-name-err">
              <p id="f-name-err" class="field__error" hidden>Write your name.</p>
            </div>
            <div class="field">
              <label for="f-email">Work email</label>
              <input id="f-email" name="email" type="email" autocomplete="email" inputmode="email" maxlength="200" required aria-describedby="f-email-err">
              <p id="f-email-err" class="field__error" hidden>Write an email address with an @, like name@company.com.</p>
            </div>
            <div class="field">
              <label for="f-company">Company (optional)</label>
              <input id="f-company" name="company" type="text" autocomplete="organization" maxlength="150" aria-describedby="f-company-err">
              <p id="f-company-err" class="field__error" hidden />
            </div>
            <div class="field">
              <label for="f-phone">Phone or WhatsApp (optional)</label>
              <input id="f-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" maxlength="40" aria-describedby="f-phone-err">
              <p id="f-phone-err" class="field__error" hidden />
            </div>
            <div class="field field--full">
              <label for="f-service">Service</label>
              <select id="f-service" name="service" aria-describedby="f-service-err">
                <option v-for="option in options" :key="option.value" :value="option.value" :selected="option.value === selected">{{ option.label }}</option>
              </select>
              <p id="f-service-err" class="field__error" hidden />
            </div>
            <div class="field field--full">
              <label for="f-message">Which task takes too much time?</label>
              <textarea id="f-message" name="message" rows="3" maxlength="4000" required aria-describedby="f-message-err" />
              <p id="f-message-err" class="field__error" hidden>Describe the task in a sentence or two.</p>
            </div>
            <input class="contact__trap" name="website" type="text" tabindex="-1" autocomplete="off" aria-hidden="true">
            <div class="btn-row"><button class="btn btn--primary" type="submit">{{ site.cta }}</button></div>
            <p class="form__status" role="status" data-form-status />
            <p class="t-small muted contact__note">We use your details only to answer this request. <a class="link" href="/privacy">Privacy policy</a></p>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>
