<script setup lang="ts">
// Three-way match: the invoice against the purchase order and the delivery note.
const rows = [
  ['Units', '120', '120', '96', true],
  ['Unit price', '$4.35', '$4.35', '', false],
  ['Tax', '8%', '8%', '', false]
] as const
</script>

<template>
  <div class="ui ui-panel match">
    <div class="ui-head"><img src="/assets/icons/pdf.svg" alt="" width="18" height="18" loading="lazy"><div class="ui-title">Halden invoice 2291</div><span class="ui-spacer" /><span class="tag tag--hold">On hold</span></div>
    <table class="match__table">
      <thead><tr><td /><th scope="col">Invoice</th><th scope="col">Order</th><th scope="col">Received</th></tr></thead>
      <tbody>
        <tr v-for="[label, a, b, c, bad] in rows" :key="label" :class="{ 'is-bad': bad }"><th scope="row">{{ label }}</th><td>{{ a }}</td><td>{{ b }}</td><td>{{ c }}</td></tr>
      </tbody>
    </table>
    <div class="match__note"><b>24 units billed, not received.</b> Credit request for $112.75 is ready to send.</div>
  </div>
</template>
