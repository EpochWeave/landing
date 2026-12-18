<script setup lang="ts">
// A company assistant that opens the page it quotes. Invented companies.
// 6 cases x $4.35 = 26.10, less 15% (3.92) = 22.18 back.
const recent = ['Minimum order for Corbel Paper', 'Who signs credit notes over $500?', 'Forklift licence renewal', 'Cold store temperature log', 'Holiday cover for dispatch', 'Northgate payment terms']
const sources = [['google-drive', 'Google Drive', '1,284'], ['slack', 'Slack', '62 channels'], ['notion', 'Notion', '310']]
const steps = [['search', 'Searched the files you can open', '1,656'], ['file', 'Read Halden supply agreement, page 6', 'PDF'], ['box', 'Checked delivery note D-5518', '3 Dec']] as const
const form = [['Supplier', 'Halden Packaging'], ['Delivery note', 'D-5518'], ['Item', 'Kraft bags, 24 cm, 6 cases'], ['Value', '$26.10'], ['Restocking, 15%', '$3.92'], ['Credit due', '$22.18']]
</script>

<template>
  <SolutionScene name="knowledge" label="A recording of a company assistant. A colleague asks whether opened stock can be returned, the assistant answers with its sources, opens the supply agreement at clause 7.2 and fills in the return form">
    <div class="kb is-asked is-split" data-drop="is-asked is-split">
      <aside class="kb-side">
        <div class="kb-dots"><span class="dots"><i /><i /><i /></span></div>
        <b class="kb-org"><i>A</i>Arden Supply<SolutionIcon name="down" /></b>
        <span class="kb-new"><SolutionIcon name="edit" />New question</span>
        <h4>Recent</h4>
        <ul><li v-for="item in recent" :key="item">{{ item }}</li></ul>
        <h4>Connected</h4>
        <ul class="kb-src"><li v-for="[icon, name, count] in sources" :key="icon"><img :src="`/assets/icons/${icon}.svg`" alt="" width="16" height="16">{{ name }}<small>{{ count }}</small></li></ul>
        <p><u>JO</u>Joel, purchasing</p>
      </aside>
      <main class="kb-main">
        <h3 class="kb-hello">What do you need to know, Joel?</h3>
        <div class="kb-thread">
          <p class="kb-q" data-gone>We opened 6 cases of the Halden bags and they're the wrong size. Can we still send them back?</p>
          <ul class="kb-steps" data-gone><li v-for="[icon, text, note] in steps" :key="text" data-step data-off><i><SolutionIcon :name="icon" /></i>{{ text }}<small>{{ note }}</small></li></ul>
          <div class="kb-answer">
            <p data-gone><b>Yes, until the end of today.</b> Halden accepts opened cases within 14 days of delivery, less a 15% restocking charge.<sup>1</sup></p>
            <p data-gone>These arrived on 3 December, so the last day is 17 December.<sup>2</sup> You would get $22.18 back for the 6 cases.</p>
            <div class="kb-cites" data-gone>
              <span class="is-open" data-cite="1" data-drop="is-open"><em>1</em><img src="/assets/icons/pdf.svg" alt="" width="18" height="18"><span><b>Halden supply agreement</b>Clause 7.2, page 6</span></span>
              <span data-cite="2"><em>2</em><img src="/assets/icons/google-drive.svg" alt="" width="18" height="18"><span><b>Delivery note D-5518</b>Signed 3 December</span></span>
              <strong class="is-done" data-fill data-drop="is-done"><SolutionIcon name="file" />Fill in the return form</strong>
            </div>
          </div>
          <div class="kb-form" data-gone>
            <header><SolutionIcon name="file" /><b>Return form</b><span>Draft</span></header>
            <dl><div v-for="[label, value] in form" :key="label"><dt>{{ label }}</dt><dd data-off>{{ value }}</dd></div></dl>
            <footer data-off><span>Edit</span><span class="is-main">Send to Halden</span></footer>
          </div>
        </div>
        <div class="kb-box" data-first><p data-ask data-hint="Ask about a contract, a procedure or a price" /><div><SolutionIcon name="clip" /><span>All sources<SolutionIcon name="down" /></span><i data-go><SolutionIcon name="up" /></i></div></div>
      </main>
      <aside class="kb-pdf">
        <header><img src="/assets/icons/pdf.svg" alt="" width="18" height="18"><b>Halden supply agreement.pdf</b><SolutionIcon name="left" /><span><i data-page data-start="1">6</i> of 14</span><SolutionIcon name="right" /><SolutionIcon name="x" /></header>
        <div class="kb-pages">
          <div class="kb-page">
            <p><b>6.3</b> Deliveries shall be made between 06:00 and 14:00 on working days. The Supplier shall give notice of any delay as soon as it becomes known.</p>
            <p><b>6.4</b> Risk in the goods passes to the Buyer on signature of the delivery note.</p>
            <p><b>6.5</b> Pallets remain the property of the Supplier and are collected at the next delivery.</p>
            <small>Page 5 of 14</small>
          </div>
          <div class="kb-page">
            <h5>7. Returns and shortages</h5>
            <p><b>7.1</b> The Buyer shall notify the Supplier of any shortage or visible damage within two working days of delivery, quoting the delivery note number.</p>
            <p><mark data-clause><b>7.2</b> Opened cases may be returned within fourteen (14) days of delivery, subject to a restocking charge of fifteen per cent (15%) of the invoiced price.</mark></p>
            <p><b>7.3</b> Chilled goods, printed goods and goods made to the Buyer's specification are excluded from clause 7.2.</p>
            <p><b>7.4</b> Credit notes shall be issued within ten working days of the goods being received at the Supplier's depot.</p>
            <h5>8. Price changes</h5>
            <p><b>8.1</b> Prices in Schedule A are fixed for twelve months from the start date. The Supplier shall give sixty days' written notice of any change.</p>
            <p><b>8.2</b> Where the Buyer does not accept a change, either party may end this agreement on thirty days' notice.</p>
            <small>Page 6 of 14</small>
          </div>
        </div>
      </aside>
    </div>
  </SolutionScene>
</template>
