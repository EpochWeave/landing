<script setup lang="ts">
// A bills inbox with a three-way match drawer. Invented companies; 24 missing cases x 4.35 plus 8% tax = 112.75.
const bills: [string, string, string, string, string, string, string, string][] = [
  ['Halden Packaging', '2291', 'PO 7730', '2 Jan', '$861.84', 'short', '24 short', '#19647e'],
  ['Corbel Paper', '90417', 'PO 7741', '4 Jan', '$1,240.00', 'ok', 'Matched', '#8a5a2b'],
  ['Westmoor Cleaning', '5583', 'PO 7738', '5 Jan', '$318.60', 'ok', 'Matched', '#2f7d5b'],
  ['Redfern Cold Store', '1126', 'PO 7729', '5 Jan', '$2,075.00', 'ok', 'Matched', '#b23a3a'],
  ['Tully Glassware', '774', 'PO 7744', '8 Jan', '$506.25', 'ok', 'Matched', '#3d5a80'],
  ['Ashdown Logistics', 'F-3301', 'PO 7735', '9 Jan', '$690.00', 'ok', 'Matched', '#4a4a4a'],
  ['Pike and Lowe', '2087', 'None', '11 Jan', '$142.50', 'none', 'No order found', '#a3631a'],
  ['Marlow Print', '640', 'PO 7746', '12 Jan', '$285.00', 'ok', 'Matched', '#5c6b2f']
]
const rows = [['Kraft bags, 24 cm', 'case', '120', '96', '120'], ['Napkins, 2-ply', 'case', '30', '30', '30']]
</script>

<template>
  <SolutionScene name="invoice" label="A recording of a bills inbox. Each invoice is matched to its order and delivery. One bills for 120 cases when 96 arrived, so a credit request for $112.75 is written and sent, and the six matched bills are approved">
    <div class="ap">
      <nav class="ap-nav"><b><i />Arden</b><span class="is-on">Bills</span><span>Orders</span><span>Deliveries</span><span>Suppliers</span><span>Payments</span><em><SolutionIcon name="search" />Find a bill, order or supplier</em><SolutionIcon name="bell" /><u>DO</u></nav>
      <div class="ap-title" data-first>
        <h3>Bills</h3>
        <div><span class="ap-btn">Upload</span><span class="ap-btn is-main is-done" data-approve data-start="Approve 6 matched" data-drop="is-done">6 approved</span></div>
      </div>
      <div class="ap-tabs"><span class="is-on">New<i>8</i></span><span>Ready to pay<i data-ready data-start="0">0</i></span><span>Scheduled<i data-scheduled data-start="21">27</i></span><span>Paid</span><em><img src="/assets/icons/xero.svg" alt="" width="18" height="18">Synced with Xero 2 min ago</em></div>
      <table class="ap-table">
        <thead><tr><th><i /></th><th>Supplier</th><th>Invoice</th><th>Order</th><th>Due</th><th>Amount</th><th>Match</th></tr></thead>
        <tbody>
          <tr v-for="[name, number, po, due, sum, kind, state, colour] in bills" :key="number" :data-bill="kind" :class="{ short: 'is-sent', ok: 'is-paid' }[kind]" data-drop="is-sent is-paid">
            <td><i /></td><td><u :style="{ background: colour }">{{ name[0] }}</u><b>{{ name }}</b></td><td>{{ number }}</td><td>{{ po }}</td><td>{{ due }}</td><td>{{ sum }}</td>
            <td><span class="ap-wait">Matching</span><span class="ap-chip" :data-start="state">{{ { short: 'Credit requested', ok: 'Approved' }[kind] || state }}</span></td>
          </tr>
        </tbody>
      </table>
      <aside class="ap-drawer">
        <header><u style="background:#19647e">H</u><div><b>Halden Packaging</b><span>Invoice 2291, due 2 January</span></div><strong>$861.84</strong><SolutionIcon name="x" /></header>
        <div class="ap-files">
          <figure><div class="ap-mini"><b>Halden Packaging</b><i /><i /><hr><i /><i /><i /><s /></div><p><b>Invoice 2291</b>3 Dec, email</p></figure>
          <figure><div class="ap-mini"><b>Arden Supply</b><i /><i /><hr><i /><i /><s /></div><p><b>Order PO 7730</b>26 Nov</p></figure>
          <figure><div class="ap-mini is-photo"><b>Delivery D-5518</b><i /><hr><i /><i /><em>96</em></div><p><b>Delivery D-5518</b>3 Dec, photo</p></figure>
        </div>
        <table class="ap-match">
          <thead><tr><th>Item</th><th>Ordered</th><th>Received</th><th>Billed</th><th /></tr></thead>
          <tbody>
            <tr v-for="([item, unit, ordered, got, billed], i) in rows" :key="item" :data-short="i ? undefined : ''">
              <td><b>{{ item }}</b><small>{{ unit }}</small></td><td><span data-cell data-off>{{ ordered }}</span></td><td><span data-cell data-off>{{ got }}</span></td><td><span data-cell data-off>{{ billed }}</span></td>
              <td><span v-if="i" class="ap-tick" data-cell data-off><SolutionIcon name="check" /></span><span v-else class="ap-diff" data-cell data-off>24 short</span></td>
            </tr>
          </tbody>
        </table>
        <p class="ap-verdict" data-verdict data-off><SolutionIcon name="alert" /><span><b>Billed for 24 cases that never arrived.</b> Both prices agree with the order.</span></p>
        <div class="ap-mail" data-off>
          <div><img src="/assets/icons/gmail.svg" alt="" width="18" height="18"><b>Draft to Halden accounts</b><span>Credit of $112.75</span></div>
          <p data-off>Hello, invoice 2291 bills 120 cases of kraft bags. Delivery note D-5518, signed on 3 December, shows 96. Please send a credit note for 24 cases, $112.75 with tax. We will pay the rest on the due date.</p>
        </div>
        <footer><span class="ap-btn">Edit</span><span class="ap-btn is-main" data-send>Send and hold $112.75</span></footer>
      </aside>
      <div class="ap-toast" data-off><SolutionIcon name="check" /><p><b>6 bills approved</b><span><i data-sum>$5,114.85</i> scheduled in Xero</span></p></div>
    </div>
  </SolutionScene>
</template>
