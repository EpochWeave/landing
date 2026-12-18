<script setup lang="ts">
// public/js/demos.js does the sums. The figures printed here are the same sums for the default values.
const fields = [
  { name: 'docs', label: 'Orders, invoices or calls a week', min: 10, max: 500, step: 10, value: 60, shown: '60' },
  { name: 'minutes', label: 'Minutes spent on each one', min: 2, max: 30, step: 1, value: 10, shown: '10 min' },
  { name: 'rate', label: 'What an hour of that work costs you', min: 3, max: 60, step: 1, value: 18, shown: '$18' }
]
</script>

<template>
  <section id="savings" class="section" aria-labelledby="savings-h">
    <div class="wrap">
      <div class="section-head">
        <h2 id="savings-h">Savings calculator for manual work</h2>
      </div>
      <form class="grid grid--top savings__grid" data-savings data-build="1500">
        <div class="span-5 savings">
          <div v-for="field in fields" :key="field.name" class="savings__row">
            <div class="savings__top"><label :for="`s-${field.name}`">{{ field.label }}</label><output :for="`s-${field.name}`" :data-out="field.name">{{ field.shown }}</output></div>
            <input :id="`s-${field.name}`" :name="field.name" type="range" :min="field.min" :max="field.max" :step="field.step" :value="field.value" :style="{ '--fill': `${(field.value - field.min) / (field.max - field.min) * 100}%` }">
          </div>
          <p>We count one minute for a person to check each result. Payback is based on a $1,500 agent, before the monthly cost of running it.</p>
        </div>
        <div class="span-7 start-6">
          <div class="card savings__result">
            <div aria-live="polite"><span class="savings__big" data-out="cost">$780</span><span data-out="hours">43 hours</span> of manual work a month</div>
            <dl class="savings__facts">
              <div><dt>Time an agent gives back</dt><dd data-out="saved">39 hours</dd></div>
              <div><dt>The build pays back in</dt><dd data-out="payback">3 months</dd></div>
            </dl>
            <a class="btn btn--primary" href="#contact" data-savings-go>Test it on your work</a>
          </div>
        </div>
      </form>
    </div>
  </section>
</template>
