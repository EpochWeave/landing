<script setup lang="ts">
// An order desk: queue, the customer's PDF and the sales order built from it. Invented companies.
const rail = ['inbox', 'users', 'tag', 'box', 'chart', 'gear'] as const
const queue = [
  ['Fern & Co Bakery', 'PO 2208, 11 lines', '09:04', 'Posted', '$1,204.60'],
  ['Old Mill Hotel', 'Weekly order, 23 lines', '08:58', 'Posted', '$2,318.15'],
  ['Harbour Kitchens', 'Photo of a list, 6 lines', '08:51', 'Posted', '$412.00'],
  ['Lakeside School', 'PO 118, 8 lines', '08:40', 'Posted', '$690.35'],
  ['Bell Street Deli', 'Reorder, 4 lines', '08:32', 'Posted', '$187.90'],
  ['Quay Coffee', 'PO 0931, 9 lines', '08:26', 'Posted', '$754.20'],
  ['Parkside Care Home', 'Spreadsheet, 31 lines', '08:15', 'Posted', '$3,062.75']
]
const fields = [['po', 'Customer PO', '4471'], ['customer', 'Customer', 'Northgate Cafes'], ['date', 'Deliver by', 'Tue 8 Dec, 10:00'], ['depot', 'Ship from', 'Old Town depot']]
const lines = [
  { said: 'Blue gloves, large, box', sku: 'GLV-BLU-L', name: 'Nitrile gloves, blue, large', qty: '40', price: '7.90', total: '316.00' },
  { said: '12oz hot cup white, case', sku: 'CUP-12-WH', name: 'Hot cup 12 oz, white, case', qty: '12', price: '38.50', total: '462.00' },
  { said: 'Bin liners heavy 90L', sku: 'BIN-90-HD', name: 'Bin liner 90 L, heavy duty', qty: '6', price: '11.25', total: '67.50' },
  { said: 'Sanitiser 5 ltr', sku: 'SAN-5L', name: 'Hand sanitiser, 5 L', qty: '2', price: '14.20', total: '28.40' }
]
const checks = [['stock', 'In stock'], ['catalogue', 'In catalogue'], ['price', 'Price list'], ['credit', 'Credit limit']]
const results = [['quickbooks', 'SO-10482 posted to QuickBooks'], ['slack', 'Pick list sent to Old Town depot'], ['outlook', 'Confirmation emailed to Ruth']]
</script>

<template>
  <SolutionScene name="order" label="A recording of an order desk. A purchase order arrives as a PDF, the AI agent reads it into a sales order, flags one price that differs from the price list, and a person settles it and creates the order">
    <div class="od">
      <div class="od-tabs"><span class="dots"><i /><i /><i /></span><span class="od-tab is-on"><em>A</em>Order desk<SolutionIcon name="x" /></span><span class="od-tab"><img src="/assets/icons/outlook.svg" alt="" width="16" height="16">Inbox, orders<SolutionIcon name="x" /></span><SolutionIcon name="plus" /></div>
      <div class="od-app">
        <nav class="od-rail"><b>A</b><span v-for="(icon, i) in rail" :key="icon" :class="{ 'is-on': !i }"><SolutionIcon :name="icon" /></span><em>MK</em></nav>
        <div class="od-queue" data-first>
          <header><b>Orders</b><span>Today</span></header>
          <div class="od-find"><SolutionIcon name="search" />Search orders</div>
          <ul>
            <li class="od-item is-open" data-new data-gone data-drop="is-open"><b>Northgate Cafes</b><time>09:12</time><span>PO 4471, 4 lines</span><em class="is-done" data-new-state data-start="New" data-drop="is-done">Posted</em></li>
            <li v-for="[name, what, time, state, sum] in queue" :key="name" class="od-item"><b>{{ name }}</b><time>{{ time }}</time><span>{{ what }}</span><em class="is-done" :title="state">{{ sum }}</em></li>
          </ul>
        </div>
        <section class="od-view">
          <header><img src="/assets/icons/pdf.svg" alt="" width="16" height="16"><b>Northgate_PO_4471.pdf</b><span>1 / 1</span><i /><SolutionIcon name="minus" /><span>84%</span><SolutionIcon name="plus" /></header>
          <div class="od-doc" data-off>
            <div class="od-paper">
              <i class="od-scan" data-temp />
              <div class="od-head"><span class="od-logo">NORTHGATE<br><small>CAFES LTD</small></span><span>PURCHASE ORDER<br><strong><mark data-box="po">No. 4471</mark></strong></span></div>
              <div class="od-meta"><p>From<br><b><mark data-box="customer">Northgate Cafes</mark></b><br>Ruth, purchasing</p><p>To<br><b>Arden Catering Supply</b><br>Orders desk</p></div>
              <table>
                <thead><tr><th>Item</th><th>Qty</th><th>Price</th><th>Total</th></tr></thead>
                <tbody><tr v-for="(line, i) in lines" :key="line.sku" :data-box="`row${i}`"><td>{{ line.said }}</td><td>{{ line.qty }}</td><td>{{ line.price }}</td><td>{{ line.total }}</td></tr></tbody>
                <tfoot><tr><td colspan="3">Order total</td><td>873.90</td></tr></tfoot>
              </table>
              <p class="od-note">Delivery: <mark data-box="date">Tuesday 8 December, before 10 am</mark></p>
              <p class="od-note">Please send from <mark data-box="depot">Old Town</mark>, the side door is open from 7.</p>
              <p class="od-sign">Ruth</p>
            </div>
          </div>
        </section>
        <section class="od-form">
          <header><b>Sales order</b><em class="is-done" data-state data-start="New" data-drop="is-done">SO-10482</em></header>
          <div class="od-fields"><div v-for="[key, label, value] in fields" :key="key"><label>{{ label }}</label><p><span :data-field="key" data-off>{{ value }}<SolutionIcon name="check" /></span></p></div></div>
          <table>
            <thead><tr><th>Product</th><th>Qty</th><th>Price</th><th>Total</th></tr></thead>
            <tbody>
              <tr v-for="(line, i) in lines" :key="line.sku" data-row data-off>
                <td><b>{{ line.name }}</b><small>{{ line.sku }}</small></td><td>{{ line.qty }}</td>
                <td v-if="i < 3">{{ line.price }}</td><td v-else><span data-price data-start="14.20">16.80</span></td>
                <td v-if="i < 3">{{ line.total }}</td><td v-else data-sum data-start="28.40">33.60</td>
              </tr>
            </tbody>
          </table>
          <div class="od-pop" data-temp>
            <p><b>This price is not on Northgate's list</b>The PO says $14.20. Their price list says $16.80.</p>
            <div><span class="od-btn is-main" data-use>Use $16.80</span><span class="od-btn">Accept $14.20</span><span class="od-btn">Ask Ruth</span></div>
          </div>
          <ul class="od-checks"><li v-for="[key, label] in checks" :key="key" :data-check="key" data-off><i><SolutionIcon name="check" /></i>{{ label }}</li></ul>
          <footer class="od-foot"><p>Total<b data-total data-start="$0.00">$879.10</b></p><span class="od-btn">Save draft</span><span class="od-btn is-main" data-create><i /><span data-start="Create order">Created</span></span></footer>
        </section>
        <div class="od-toast" data-off><ul><li v-for="[icon, text] in results" :key="icon" data-off><img :src="`/assets/icons/${icon}.svg`" alt="" width="18" height="18">{{ text }}</li></ul></div>
      </div>
    </div>
  </SolutionScene>
</template>
