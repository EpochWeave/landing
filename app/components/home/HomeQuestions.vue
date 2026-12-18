<script setup lang="ts">
import { homeQuestions } from '~/utils/questions'
import { site } from '~/utils/site'
</script>

<template>
  <section id="questions" class="section" aria-labelledby="questions-h">
    <div class="wrap">
      <div class="grid grid--top">
        <div class="span-5">
          <h2 id="questions-h">Questions about AI automation</h2>
          <p class="questions__more">Something else? <a class="link" :href="`mailto:${site.email}`">Email {{ site.email }}</a></p>
          <div class="frame frame--photo questions__photo">
            <img class="frame__img" src="/images/photos/nairobi-800.webp" srcset="/images/photos/nairobi-800.webp 800w, /images/photos/nairobi-1600.webp 1600w" sizes="(min-width: 1024px) 1000px, 100vw" alt="The Nairobi skyline in daylight" width="800" height="400" loading="lazy" data-source="stand-in" data-subject="Nairobi">
          </div>
        </div>
        <div class="faq span-7 start-6">
          <div v-for="item in homeQuestions" :key="item.q" class="faq__item">
            <h3>{{ item.q }}</h3>
            <p>{{ item.a }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
