<script setup lang="ts">
// A live call console. Job positions are hours after 08:00 on a board that runs to 17:00. Invented company.
const hours = ['08', '09', '10', '11', '12', '13', '14', '15', '16']
const crew: { who: string, skill: string, jobs: [number, number, string][] }[] = [
  { who: 'Amir', skill: 'Heating', jobs: [[0, 2, 'Boiler service'], [2.5, 3, 'Radiators'], [6.5, 2, 'Annual check']] },
  { who: 'Wanda', skill: 'Drains', jobs: [[0, 3, 'Blocked drain'], [3.5, 4.5, 'Camera survey']] },
  { who: 'Luis', skill: 'Leaks', jobs: [[1, 4, 'Kitchen refit'], [5.5, 3, 'Kitchen refit']] },
  { who: 'Tom', skill: 'Leaks', jobs: [[0.5, 2, 'Tap and valve'], [3, 2, 'Shower tray']] }
]
const talk: [string, string, string][] = [
  ['hello', 'agent', 'Brightwell Plumbing, this is the AI assistant. How can I help?'],
  ['leak', 'caller', 'Hi, there\'s water coming through the kitchen ceiling.'],
  ['confirm', 'agent', 'Let\'s get that stopped. Is this Elena, at Mill Lane?'],
  ['today', 'caller', 'Yes. Can someone come today?'],
  ['offer', 'agent', 'Tom can be there at 14:00. Please turn off the stopcock under the sink now.'],
  ['thanks', 'caller', 'It\'s off. 14:00 is fine, thank you.']
]
const acts: [string, 'user' | 'calendar' | 'check' | 'message', string, string, string][] = [
  ['customer', 'user', 'find_customer', 'Elena Marsh, Mill Lane', '182 ms'],
  ['slot', 'calendar', 'find_slot', 'leak, today: Tom at 14:00', '240 ms'],
  ['book', 'check', 'book_job', 'Job 8841, Tom, 14:00', '315 ms'],
  ['text', 'message', 'send_text', 'Confirmation to Elena', '208 ms']
]
const facts = [['problem', 'Problem', 'Leak through kitchen ceiling'], ['urgency', 'Urgency', 'Active leak, same day'], ['address', 'Address', 'Mill Lane'], ['visit', 'Last visit', 'Bathroom refit, March']]
const bars = Array.from({ length: 44 }, (_, i) => Math.round(20 + 34 * Math.abs(Math.sin(i * 1.7)) + 30 * Math.abs(Math.sin(i * 0.43))))
</script>

<template>
  <SolutionScene name="call" label="A recording of a live call console. A customer reports a leak, the AI agent finds their record, checks which plumber is free, books Tom for 14:00 on the day's board and texts a confirmation">
    <div class="vc is-over" data-drop="is-over">
      <header class="vc-top"><b><i><SolutionIcon name="phone" /></i>Brightwell Plumbing</b><span class="is-on">Live</span><span>Calls</span><span>Schedule</span><span>Agent</span><em>Thursday 17 December</em><u>RB</u></header>
      <section class="vc-caller">
        <div class="vc-state"><i /><span data-live data-start="Live call">Call ended</span><b data-clock data-start="00:00">00:41</b></div>
        <h3 data-name data-start="New caller">Elena Marsh</h3>
        <p data-since data-start="Looking up the number">Customer since 2021</p>
        <div class="vc-wave"><i v-for="(h, i) in bars" :key="i" :style="{ '--h': `${h}%`, '--i': i % 11 }" /></div>
        <div class="vc-who"><span class="is-caller">Caller</span><span class="is-agent">AI agent</span></div>
        <dl><div v-for="[key, label, value] in facts" :key="key"><dt>{{ label }}</dt><dd :data-fact="key" data-off>{{ value }}</dd></div></dl>
        <footer><span>Listen in</span><span>Take over</span></footer>
      </section>
      <section class="vc-mid">
        <h4>Transcript</h4>
        <div class="vc-talk" data-first>
          <div v-for="[key, who, words] in talk" :key="key" class="vc-turn" :class="`is-${who}`" :data-turn="key" data-gone><b>{{ who === 'agent' ? 'AI agent' : 'Caller' }}</b><p>{{ words }}</p></div>
        </div>
        <div class="vc-sum" data-gone><b>Summary</b><p>Leak through the kitchen ceiling. Water is off. Tom arrives at 14:00, Elena has the text.</p></div>
      </section>
      <section class="vc-right">
        <div class="vc-board">
          <h4>Today's board<span>4 plumbers</span></h4>
          <div class="vc-hours"><span v-for="hour in hours" :key="hour">{{ hour }}</span></div>
          <div v-for="row in crew" :key="row.who" class="vc-crew" data-crew>
            <p><b>{{ row.who }}</b>{{ row.skill }}</p>
            <div>
              <span v-for="[start, length, name] in row.jobs" :key="start" :style="{ left: `${start / 9 * 100}%`, width: `${length / 9 * 100}%` }">{{ name }}</span>
              <span v-if="row.who === 'Tom'" class="vc-hold is-booked" data-hold data-off data-drop="is-booked" :style="{ left: `${6 / 9 * 100}%`, width: `${2 / 9 * 100}%` }"><b>Elena Marsh</b>14:00, leak</span>
            </div>
          </div>
          <i class="vc-now"><span>11:22</span></i>
        </div>
        <div class="vc-log">
          <h4>Actions</h4>
          <div v-for="[key, icon, call, result, ms] in acts" :key="key" :data-act="key" data-off><i><SolutionIcon :name="icon" /></i><code>{{ call }}</code><span>{{ result }}</span><small>{{ ms }}</small></div>
        </div>
      </section>
    </div>
  </SolutionScene>
</template>
