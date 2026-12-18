<script setup lang="ts">
import { photoCredits } from '~/utils/photoCredits'

definePageMeta({ layout: 'legal' })
usePageSeo({
  title: 'Photo Credits | EpochWeave',
  description: 'Photographers, sources and licences for the photographs on epochweave.com.',
  path: '/credits'
})
</script>

<template>
  <div class="prose">
    <h1>Photo credits</h1>
    <p>These photographs come from Wikimedia Commons. We cropped and compressed them. The people and places shown have no connection to EpochWeave.</p>
    <ul>
      <li v-for="photo in photoCredits" :key="photo.href"><a :href="photo.href" rel="noopener">{{ photo.title }}</a> by {{ photo.by }}, <a :href="photo.licenceHref" rel="noopener license">{{ photo.licence }}</a></li>
    </ul>
    <h2>Product logos</h2>
    <p>Logos of other products mark the tools a workflow can connect. They belong to their owners, who do not endorse or sponsor EpochWeave.</p>
  </div>
</template>
