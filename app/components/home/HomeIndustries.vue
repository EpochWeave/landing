<script setup lang="ts">
const rows = [
  { key: 'wholesale', name: 'Wholesalers and distributors', text: 'Orders in forty layouts become one clean sales order.', link: 'See order entry', to: 'order-entry-automation', img: 'warehouse', alt: 'A worker drives an orange forklift past wrapped pallets in a warehouse' },
  { key: 'accounts', name: 'Finance and accounting teams', text: 'Overcharges, duplicates and changed bank details are caught before payment.', link: 'See invoice checking', to: 'invoice-processing-automation', img: 'desk-notes', alt: 'A person in a dark jacket writes in a notebook beside a laptop' },
  { key: 'field', name: 'Field services and clinics', text: 'Calls after hours end in a booked visit, with the history attached.', link: 'See the phone agent', to: 'ai-phone-agent', img: 'electrician', alt: 'An electrician in an orange vest works on a wall-mounted meter' },
  { key: 'kenya', name: 'Retail and trade in Kenya', text: 'M-Pesa receipts find their invoice, and the eTIMS record is issued.', link: 'See M-Pesa and eTIMS', to: 'mpesa-etims-reconciliation', img: 'nairobi-shop', alt: 'Woven baskets in red, blue and natural fibre on shelves in a Nairobi shop' }
]
</script>

<template>
  <section id="industries" class="section" aria-labelledby="industries-h">
    <div class="wrap">
      <div class="section-head">
        <h2 id="industries-h">AI agents for trade, finance and field service</h2>
      </div>
      <div class="grid grid--top fill" data-peek>
        <ul class="rows span-5 audience">
          <li v-for="row in rows" :key="row.key" :data-peek-to="row.key"><span class="rows__name">{{ row.name }}</span><p>{{ row.text }} <a class="link" :href="`/solutions/${row.to}`">{{ row.link }}</a></p></li>
        </ul>
        <div class="frame frame--photo frame--fill span-7 start-6">
          <img v-for="(row, i) in rows" :key="row.key" class="frame__img" :data-peek-for="row.key" :src="`/images/photos/${row.img}-1600.webp`" :srcset="`/images/photos/${row.img}-800.webp 800w, /images/photos/${row.img}-1600.webp 1600w`" sizes="(min-width: 1024px) 738px, 100vw" :alt="row.alt" width="1600" height="1200" loading="lazy" :hidden="i > 0" data-source="stand-in" :data-subject="row.name">
        </div>
      </div>
    </div>
  </section>
</template>
