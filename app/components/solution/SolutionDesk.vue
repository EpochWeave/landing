<script setup lang="ts">
// The operations desk of an invented wholesaler, Kestrel. Every figure is made up.
// The markup is the finished screen; public/js/scene-scripts.js (desk) plays it from the start.
const rows = [
  { id: 'brook', ini: 'BH', tone: 1, who: 'Brook House', kind: 'Order', what: 'Order 4468, 7 lines', time: '09:14', state: 'Posted', cls: 'is-done is-sel', start: 'Checking', drop: 'is-done is-sel', gone: true },
  { id: 'north', ini: 'NC', tone: 2, who: 'Northgate Cafes', kind: 'Order', what: 'Order 4467, 4 lines', time: '09:12', state: 'Posted', cls: 'is-done', start: 'Checking', drop: 'is-done', gone: true },
  { id: 'tern', ini: 'TR', tone: 3, who: 'Tern Roasters', kind: 'Order', what: 'Order 4466, 11 lines', time: '09:10', state: 'Checking', cls: 'is-busy' },
  { ini: 'HS', tone: 4, who: 'Halden Supplies', kind: 'Invoice', what: 'Bill 2207, 24 units short', time: '09:02', state: 'Needs you', cls: 'is-you' },
  { ini: 'MD', tone: 5, who: 'Millbank Dental', kind: 'Payment', what: '$640.00, no reference', time: '08:51', state: 'Needs you', cls: 'is-you' },
  { ini: 'AP', tone: 2, who: 'Arden Paper', kind: 'Invoice', what: 'Bill 2206, matched', time: '08:31', state: 'Posted', cls: 'is-done' },
  { ini: 'OB', tone: 4, who: 'Oakley Books', kind: 'Payment', what: '$1,920.00, matched', time: '08:22', state: 'Posted', cls: 'is-done' }
]
const steps = [
  ['09:14', 'Read the email'],
  ['09:14', 'Prices and stock'],
  ['09:14', 'Credit limit'],
  ['09:15', 'Depot differs, held'],
  ['09:21', 'Posted to QuickBooks']
]
</script>

<template>
  <SolutionScene name="desk" label="A recording of an operations desk. Orders, invoices and payments arrive in one queue and agents post the ones that agree with the records. An order asking for a new depot is held, a person sends the buyer a question, the reply confirms the depot and the order is posted">
    <div class="dk">
      <header class="dk-bar">
        <span class="dots"><i /><i /><i /></span>
        <span class="dk-search"><SolutionIcon name="search" />Search orders, bills, customers<kbd>Ctrl K</kbd></span>
        <span class="dk-who"><u data-tone="2">FM</u><u data-tone="4">JW</u><u data-tone="1">DO</u></span>
      </header>
      <div class="dk-body">
        <nav class="dk-side">
          <b class="dk-org"><i>K</i>Kestrel Wholesale</b>
          <span class="is-on"><SolutionIcon name="inbox" />Needs you<em data-you data-start="2">2</em></span>
          <span><SolutionIcon name="gear" />Agents working<em>1</em></span>
          <span><SolutionIcon name="message" />Waiting on others<em data-wait data-start="0">0</em></span>
          <span><SolutionIcon name="check" />Posted today<em data-posted data-start="40">42</em></span>
          <h5>Agents</h5>
          <p><i class="is-run" />Order agent<small>Reading Tern Roasters</small></p>
          <p><i />Invoice agent<small>Waiting for bills</small></p>
          <p><i />Payments agent<small>Bank feed at 10:00</small></p>
          <span class="dk-me"><u data-tone="2">FM</u>Faith Mwangi<small>Operations</small></span>
        </nav>

        <section class="dk-queue" data-first>
          <header><h4>Today</h4><span><b>All 48</b><span>Needs you</span><span>Agents</span><span>Posted</span></span></header>
          <ul>
            <li v-for="row in rows" :key="row.who" :class="row.cls" :data-row="row.id" :data-drop="row.drop" :data-gone="row.gone ? '' : undefined">
              <u :data-tone="row.tone">{{ row.ini }}</u>
              <p><b>{{ row.who }}</b><small>{{ row.what }}</small></p>
              <time>{{ row.time }}</time>
              <em :data-start="row.start">{{ row.state }}</em>
            </li>
          </ul>
        </section>

        <section class="dk-main">
          <p class="dk-empty" data-temp><SolutionIcon name="inbox" />Open an item to see what the agent found</p>
          <div class="dk-open" data-off>
            <header class="dk-head">
              <span>Orders <i>/</i> <b>4468</b></span>
              <em class="is-done" data-state data-start="Needs you" data-drop="is-done is-wait">Posted</em>
              <span class="dk-head__by"><u data-tone="2">FM</u>Faith</span>
            </header>
            <div class="dk-split">
              <div class="dk-pad">
              <h3>Brook House wants a new depot</h3>
              <p class="dk-from">Email from Sam Kariuki, buyer at Brook House, 09:14</p>
              <ol class="dk-steps">
                <li v-for="([when, what], i) in steps" :key="what" :class="{ 'is-held': i === 3, 'is-last': i === 4 }" data-off><i /><b>{{ what }}</b><small>{{ when }}</small></li>
              </ol>
              <div class="dk-cmp">
                <div class="dk-card">
                  <h4><SolutionIcon name="message" />Their email</h4>
                  <p class="dk-quote">Hi team, same as last week please, 7 lines on the attached list. Deliver to our <mark data-diff>Riverside depot</mark> from Monday.</p>
                  <dl><div><dt>Lines</dt><dd>7</dd></div><div><dt>Total</dt><dd>$1,284.00</dd></div></dl>
                </div>
                <div class="dk-card">
                  <h4><SolutionIcon name="user" />Customer record</h4>
                  <dl>
                    <div><dt>Account</dt><dd>BH-0112</dd></div>
                    <div><dt>Price list</dt><dd>Trade B, $1,284.00</dd></div>
                    <div><dt>Credit left</dt><dd>$4,100.00</dd></div>
                    <div class="dk-depot"><dt>Deliver to</dt><dd><mark class="is-new" data-diff data-depot data-start="Old Town depot" data-drop="is-new">Riverside depot</mark><s data-off>Old Town</s></dd></div>
                  </dl>
                </div>
              </div>
            </div>
            <div class="dk-thread">
                <h4>Conversation<small>Brook House</small></h4>
                <p class="dk-none" data-temp>No messages yet</p>
                <div class="dk-draft" data-temp>
                  <small>Drafted by the order agent</small>
                  <p data-draft>Hi Sam, your order says Riverside depot but your account lists Old Town. Should we deliver to Riverside from now on?</p>
                  <span class="dk-send"><u>Edit</u><b>Send question</b></span>
                </div>
                <div class="dk-msg is-out" data-gone data-sent><u data-tone="2">FM</u><p><small>Faith to Sam, 09:16</small>Hi Sam, your order says Riverside depot but your account lists Old Town. Should we deliver to Riverside from now on?</p></div>
                <div class="dk-msg" data-gone data-reply><u data-tone="1">SK</u><p><small>Sam Kariuki, 09:20</small>Yes, Riverside from Monday. Please update our account.</p></div>
            </div>
            </div>
          </div>
          <div class="dk-toast" data-off><img src="/assets/icons/quickbooks.svg" alt="" width="22" height="22"><p><b>Order 4468 posted</b>Depot updated on BH-0112</p></div>
        </section>
      </div>
    </div>
  </SolutionScene>
</template>
