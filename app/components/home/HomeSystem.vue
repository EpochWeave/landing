<script setup lang="ts">
// One example of a custom system: the operations desk of an invented wholesaler.
const queue = [
  ['BH', 4, 'Brook House', 'Order, new depot', 'Needs you', 'you', '09:14'],
  ['HS', 2, 'Halden Supplies', 'Invoice, 24 units short', 'Needs you', 'you', '09:02'],
  ['MD', 3, 'Millbank Dental', 'Payment, no reference', 'Needs you', 'you', '08:51'],
  ['NC', 1, 'Northgate Cafes', 'Order, 4 lines', 'Queued', '', '09:16'],
  ['TR', 5, 'Tern Roasters', 'Order, 11 lines', 'Queued', '', '09:15'],
  ['AP', 2, 'Arden Paper', 'Invoice, matched', 'Posted', 'done', '08:31'],
  ['OB', 3, 'Oakley Books', 'Payment, matched', 'Posted', 'done', '08:22'],
  ['CS', 1, 'Cedar Studio', 'Order, 2 lines', 'Posted', 'done', '08:15'],
  ['LK', 4, 'Larch Kitchen', 'Order, 7 lines', 'Posted', 'done', '08:04'],
  ['WV', 5, 'Westview Offices', 'Payment, matched', 'Posted', 'done', '07:58'],
  ['PF', 2, 'Pinefield Flats', 'Order, 3 lines', 'Posted', 'done', '07:49']
] as const
const compare = [
  ['Products', '7 lines', '7 matched', false],
  ['Prices', '$1,284.00', '$1,284.00', false],
  ['Credit left', '', '$4,100.00', false],
  ['Deliver to', 'Riverside depot', 'Old Town depot', true]
] as const
const log = [
  ['09:14', 'Order read from email, 7 lines'],
  ['09:14', 'Prices and stock checked'],
  ['09:15', 'New depot found, order held'],
  ['09:15', 'Question to the buyer drafted']
]
</script>

<template>
  <section id="system" class="section" aria-labelledby="system-h">
    <div class="wrap">
      <div class="grid">
        <div class="span-5"><h2 id="system-h">A custom operations desk for your whole team</h2></div>
        <div class="span-7 start-6 stack-4">
          <p>Orders, invoices and payments arrive in one queue. Agents clear what agrees with your records. Your team opens the rest and sees both versions side by side.</p>
          <p><a class="link" href="/services/custom-systems">See custom systems</a></p>
        </div>
      </div>
      <div class="ui app fill" role="img" aria-label="An operations desk: the morning's orders, invoices and payments on the left, and on the right an order held because the delivery depot differs from the customer record">
        <div class="app__pane app__pane--list" aria-hidden="true">
          <div class="ui ui-panel ui-win" data-ui="window" data-ui-still data-open="Queued" data-work="Checking" data-done="Posted">
            <div class="ui-win__bar"><span class="ui-win__crumb">Queue <i>/</i> <b>Today</b></span><span class="ui-spacer" /></div>
            <div class="ui-win__body app__rows">
              <div class="ui-win__main">
                <ul class="ui-win__rows">
                  <li v-for="[initials, tone, who, what, state, kind, time] in queue" :key="who" class="ui-win__row" data-row><span class="ui-avatar" :data-tone="tone">{{ initials }}</span><span class="ui-win__who">{{ who }}</span><span class="ui-win__sub">{{ what }}</span><span class="ui-win__st" :class="{ 'is-you': kind === 'you', 'is-done': kind === 'done' }" data-st>{{ state }}</span><span class="ui-win__age">{{ time }}</span></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div class="app__pane app__pane--open job" aria-hidden="true">
          <div class="job__bar"><span>Order 4468</span><span class="job__state">Needs you</span></div>
          <div class="job__body">
            <div class="job__title">Brook House wants a new depot</div>
            <table class="ops__cmp">
              <thead><tr><td /><th scope="col">Their email</th><th scope="col">Your records</th></tr></thead>
              <tbody><tr v-for="[label, theirs, yours, bad] in compare" :key="label" :class="{ 'is-bad': bad }"><th scope="row">{{ label }}</th><td>{{ theirs }}</td><td>{{ yours }}</td></tr></tbody>
            </table>
            <div class="ops__next"><span>Ask the buyer to confirm before picking starts.</span><span class="ops__yes">Send question</span></div>
            <div class="job__sub">What the agent did</div>
            <ul class="job__log">
              <li v-for="[when, what] in log" :key="what"><span>{{ when }}</span><span>{{ what }}</span></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
