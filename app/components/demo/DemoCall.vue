<script setup lang="ts">
const heights = [4, 8, 13, 9, 17, 11, 21, 15, 8, 12, 19, 10, 6, 14, 20, 12, 7, 16, 10, 5, 12, 18, 9, 5]
const actions = ['Address found in the CRM', 'Nearest free engineer: Tom, 14:00', 'Job and call notes saved']
</script>

<template>
  <div class="ui ui-panel call">
    <div class="ui-head"><span class="call__dot" /><div class="ui-title">Inbound call</div><span class="ui-spacer" /><div class="ui-meta">01:38</div></div>
    <div class="call__wave"><i v-for="(h, i) in heights" :key="i" :style="{ '--h': `${h}px`, '--i': i }" /></div>
    <div class="call__said"><b>Caller</b>There's water coming through the ceiling, can someone come today?</div>
    <div class="call__said is-agent"><b>Agent</b>Yes. Tom can be with you at 14:00. Turn the stopcock off now if you can reach it.</div>
    <ul class="call__acts"><li v-for="action in actions" :key="action"><svg viewBox="0 0 16 16"><path d="m4 8.2 2.6 2.6 5.4-6" /></svg>{{ action }}</li></ul>
  </div>
</template>
