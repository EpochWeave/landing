<script setup lang="ts">
import { services } from '~/utils/services'

// The drawings are specs for public/assets/diagrams; icons live in public/assets/icons.
const moment = JSON.stringify({ from: 'base' })
</script>

<template>
  <section id="services" class="section ground-inverse" data-moment="iris-opens" :data-moment-opts="moment" aria-labelledby="services-h">
    <div class="wrap">
      <div class="section-head">
        <h2 id="services-h">AI integration, AI automation and custom systems</h2>
      </div>
      <div class="grid examples__bar">
        <div class="tabs span-5" role="tablist" aria-label="Services">
          <button v-for="(service, i) in services" :id="`tab-${service.slug}`" :key="service.slug" class="tab" role="tab" type="button" :aria-selected="i === 0" :aria-controls="`panel-${service.slug} screen-${service.slug}`" :tabindex="i === 0 ? 0 : -1">{{ service.name }}</button>
        </div>
        <div class="span-7 start-6">
          <div v-for="(service, i) in services" :id="`panel-${service.slug}`" :key="service.slug" role="tabpanel" :aria-labelledby="`tab-${service.slug}`" :hidden="i > 0">
            <p>{{ service.card }}</p>
            <p class="examples__more"><a class="link" :href="`/services/${service.slug}`">See {{ service.name === 'Custom systems' ? 'custom systems' : service.name }}</a></p>
          </div>
        </div>
      </div>
      <div class="frame examples__frame fill">
        <div v-for="(service, i) in services" :id="`screen-${service.slug}`" :key="service.slug" class="examples__screen" :hidden="i > 0">
          <div class="dg" :data-diagram="JSON.stringify(service.diagram)" />
        </div>
      </div>
    </div>
  </section>
</template>
