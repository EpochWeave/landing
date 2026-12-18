<script setup lang="ts">
// A day of paybill payments matched to invoices. Invented businesses; the six payments add up to KES 76,050.
const rows = [
  { time: '10:02', code: 'TLK4X81QPA', from: 'Baraka Stores', amount: 18400, invoice: 'INV-0932', why: 'Account number' },
  { time: '10:05', code: 'TLK4X86RDT', from: 'Kilele Cafe', amount: 6250, invoice: 'INV-0935', why: 'Account number' },
  { time: '10:09', code: 'TLK4X90BWE', from: 'Jane Wanjiru', amount: 25000, invoice: 'INV-0928', why: 'Name and amount' },
  { time: '10:14', code: 'TLK4XA2MNC', from: 'P. Otieno', amount: 7500, invoice: 'INV-0940', why: 'Chosen by Faith', odd: true },
  { time: '10:17', code: 'TLK4XA6JHS', from: 'Jane Wanjiru', amount: 15000, invoice: 'INV-0930', why: 'Name and amount' },
  { time: '10:21', code: 'TLK4XB1VKF', from: 'Mto Traders', amount: 3900, invoice: 'INV-0941', why: 'Phone number' }
]
const kes = (n: number) => n.toLocaleString('en-US')

// The QR pattern is decoration: it holds no data.
const N = 25
const corners: [number, number][] = [[0, 0], [N - 7, 0], [0, N - 7]]
let seed = 7
let dots = ''
for (let y = 0; y < N; y++) {
  for (let x = 0; x < N; x++) {
    seed = (seed * 1103515245 + 12345) % 2147483648
    const inCorner = corners.some(([a, b]) => x >= a - 1 && x < a + 8 && y >= b - 1 && y < b + 8)
    if (!inCorner && seed / 2147483648 > 0.52) dots += `M${x} ${y}h1v1h-1z`
  }
}
for (const [x, y] of corners) dots += `M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5zM${x + 2} ${y + 2}h3v3h-3z`
</script>

<template>
  <SolutionScene name="payments" label="A recording of a reconciliation screen. M-Pesa payments arrive one by one, each finds its invoice and gets an electronic tax invoice, and one payment with two possible invoices is settled by a person before the day is closed">
    <div class="mp">
      <header class="mp-top"><b>Savanna Hardware</b><span>Dashboard</span><span class="is-on">Payments</span><span>Invoices</span><span>Tax</span><span>Reports</span><u>FM</u></header>
      <div class="mp-kpis">
        <h3>Paybill<small>Thursday 17 December</small></h3>
        <div><span>Received, KES</span><b data-got data-start="0">76,050</b></div>
        <div><span>Matched, KES</span><b data-matched data-start="0">76,050</b></div>
        <div><span>Tax invoices</span><b data-issued data-start="0">6</b></div>
        <div><span>To check</span><b data-left>0</b></div>
        <strong class="is-done" data-close data-start="Close the day" data-drop="is-done">Closed</strong>
      </div>
      <div class="mp-body">
        <section class="mp-list" data-first>
          <div class="mp-cols"><span>Received from M-Pesa</span><span>Your open invoices</span></div>
          <div v-for="row in rows" :key="row.code" class="mp-row is-ok" data-drop="is-ok" :data-pay="row.amount" :data-odd="row.odd ? '' : undefined" data-gone>
            <div class="mp-in"><time>{{ row.time }}</time><p><b>{{ row.from }}</b><small>{{ row.code }}</small></p><strong>{{ kes(row.amount) }}</strong></div>
            <i class="mp-link"><SolutionIcon name="check" /></i>
            <div class="mp-out">
              <p class="mp-hit"><b>{{ row.invoice }}</b><small>{{ row.why }}</small></p><strong class="mp-hit">{{ kes(row.amount) }}</strong><em class="mp-tax" data-off>eTIMS sent</em>
              <p class="mp-ask"><b>Two invoices fit</b><small>INV-0937 or INV-0940</small></p><span class="mp-ask mp-btn">Choose</span>
              <span class="mp-seek">Looking for the invoice</span>
            </div>
          </div>
          <div class="mp-pick" data-temp>
            <b>Which invoice did P. Otieno pay?</b>
            <p><i /><span><b>INV-0937</b>Roofing nails, due 22 December</span>7,500</p>
            <p data-choose><i /><span><b>INV-0940</b>Paint, due 15 December</span>7,500</p>
          </div>
        </section>
        <aside class="mp-side">
          <h4>Tax invoice sent at 10:02</h4>
          <div class="mp-receipt" data-receipt data-off>
            <b>SAVANNA HARDWARE</b><span>Nairobi</span><span>TAX INVOICE</span>
            <dl><div><dt>Invoice</dt><dd>INV-0932</dd></div><div><dt>Buyer</dt><dd>Baraka Stores</dd></div><div><dt>Buyer PIN</dt><dd>P05*****8K</dd></div></dl>
            <dl><div><dt>Cement x 20</dt><dd>15,862.07</dd></div><div><dt>VAT 16%</dt><dd>2,537.93</dd></div><div><dt>Total KES</dt><dd>18,400.00</dd></div></dl>
            <dl><div><dt>M-PESA</dt><dd>TLK4X81QPA</dd></div></dl>
            <svg :viewBox="`0 0 ${N} ${N}`"><path :d="dots" fill-rule="evenodd" /></svg>
          </div>
        </aside>
      </div>
      <div class="mp-toast" data-off><img src="/assets/icons/quickbooks.svg" alt="" width="22" height="22"><p><b>Day closed</b>KES 76,050 posted to QuickBooks</p></div>
    </div>
  </SolutionScene>
</template>
