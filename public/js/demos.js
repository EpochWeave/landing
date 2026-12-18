// The savings calculator (HomeSavings.vue).
document.querySelectorAll('[data-savings]').forEach((form) => {
  const field = name => form.elements[name]
  const out = name => form.querySelector(`[data-out="${name}"]`)
  const money = value => `$${Math.round(value).toLocaleString('en-US')}`
  const REVIEW = 1 // minutes a person still spends checking each document
  const WEEKS = 52 / 12
  const build = Number(form.dataset.build)

  const draw = () => {
    const [docs, minutes, rate] = ['docs', 'minutes', 'rate'].map(name => Number(field(name).value))
    const hours = docs * minutes * WEEKS / 60
    const saved = docs * Math.max(0, minutes - REVIEW) * WEEKS / 60
    const worth = saved * rate
    out('docs').textContent = docs
    out('minutes').textContent = `${minutes} min`
    out('rate').textContent = `$${rate}`
    out('hours').textContent = `${Math.round(hours)} hours`
    out('cost').textContent = money(hours * rate)
    out('saved').textContent = `${Math.round(saved)} hours`
    const months = build / worth
    out('payback').textContent = months < 1 ? 'under a month' : months > 24 ? 'over two years' : `${Math.ceil(months)} month${Math.ceil(months) > 1 ? 's' : ''}`
    for (const name of ['docs', 'minutes', 'rate']) {
      const input = field(name)
      input.style.setProperty('--fill', `${(input.value - input.min) / (input.max - input.min) * 100}%`)
    }
  }
  form.addEventListener('input', draw)
  form.addEventListener('submit', e => e.preventDefault())
  draw()

  // Carry the numbers into the contact form so the visitor does not retype them.
  form.querySelector('[data-savings-go]')?.addEventListener('click', () => {
    const message = document.querySelector('form[data-contact] [name="message"]')
    if (message && !message.value) message.value = `We handle about ${field('docs').value} orders, invoices or calls a week, around ${field('minutes').value} minutes each. `
    window.gtag?.('event', 'savings_to_contact', { docs: field('docs').value })
  })
})
