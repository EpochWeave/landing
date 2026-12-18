<script setup lang="ts">
const steps = [
  ['Test run, free', 'Pick one task and share a few real examples. You see how the AI handles them before you pay.'],
  ['Fixed price', 'A written proposal with the scope, the delivery date, the price and the running costs.'],
  ['Trial beside your team', 'The agent does the real work while your team carries on. You compare the two.'],
  ['Live, with approvals', 'It starts with a person approving everything. You loosen that when you are ready.']
]
const moment = JSON.stringify({ strength: 0.5 })
</script>

<template>
  <section id="process" class="section" aria-labelledby="process-h">
    <div class="wrap">
      <div class="section-head">
        <h2 id="process-h">The process, from free test to live</h2>
      </div>
      <div class="frame frame--photo fill process__photo" data-moment="liquid-hover" :data-moment-opts="moment">
        <img class="frame__img" src="/images/photos/meeting-room-1600.webp" srcset="/images/photos/meeting-room-800.webp 800w, /images/photos/meeting-room-1600.webp 1600w" sizes="(min-width: 1440px) 1280px, (min-width: 640px) and (max-width: 1023px) 1300px, 100vw" alt="Two yellow chairs, a leather sofa and a low table in front of a slate-grey panelled wall" width="1600" height="700" loading="lazy" data-source="stand-in" data-subject="meeting room">
      </div>
      <ol class="grid process__steps">
        <li v-for="([name, text], i) in steps" :key="name" class="span-3">
          <h3><span class="process__n">{{ i + 1 }}</span>{{ name }}</h3>
          <p>{{ text }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>
