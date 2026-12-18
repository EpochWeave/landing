// Contact form: checks the fields, then POSTs JSON (types/contact.ts) to the form's data-endpoint.
// Runs in the capture phase so it replaces the design kit's multipart sender.
const rules = {
  name: v => v ? '' : 'Write your name.',
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Write an email address with an @, like name@company.com.',
  message: v => v ? '' : 'Describe the task in a sentence or two.'
}

const showError = (field, text) => {
  const line = document.getElementById(`${field.id}-err`)
  if (text) field.setAttribute('aria-invalid', 'true')
  else field.removeAttribute('aria-invalid')
  if (line) {
    if (text) line.textContent = text
    line.hidden = !text
  }
}

// A pricing button picks its service in the form below
document.querySelectorAll('a[data-service]').forEach((link) => {
  link.addEventListener('click', () => {
    const select = document.querySelector('form[data-contact] [name="service"]')
    if (select) select.value = link.dataset.service
  })
})

document.querySelectorAll('form[data-contact]').forEach((form) => {
  form.noValidate = true
  const status = form.querySelector('[data-form-status]')
  const button = form.querySelector('[type="submit"]')
  const say = text => { status.textContent = text }
  const reject = (errors) => {
    const bad = Object.keys(errors).map(n => [form.elements[n], errors[n]]).filter(([f]) => f?.id)
    bad.forEach(([field, text]) => showError(field, text))
    if (bad.length) {
      say(bad.length === 1 ? '1 field to fix.' : `${bad.length} fields to fix.`)
      bad[0][0].focus()
    }
    return bad.length > 0
  }
  let sending = false

  form.addEventListener('input', e => showError(e.target, ''))

  form.addEventListener('submit', async (e) => {
    e.preventDefault()
    e.stopImmediatePropagation()
    if (sending) return

    const value = name => (form.elements[name]?.value ?? '').trim()
    const errors = {}
    for (const [name, check] of Object.entries(rules)) {
      const text = check(value(name))
      showError(form.elements[name], text)
      if (text) errors[name] = text
    }
    if (reject(errors)) return

    const endpoint = form.dataset.endpoint
    if (!endpoint) {
      const choice = form.elements.service.selectedOptions[0].text
      const body = [value('message'), '', `Service: ${choice}`, value('name'), value('company'), value('phone'), value('email')]
        .filter((line, i) => line || i === 1).join('\n')
      location.href = `${form.action}?subject=${encodeURIComponent(`Test run request from ${value('name')}`)}&body=${encodeURIComponent(body)}`
      say('Your email app should open with the request written. Press send there.')
      return
    }

    const utm = Object.fromEntries([...new URLSearchParams(location.search)].filter(([k]) => k.startsWith('utm_')))
    const payload = {
      name: value('name'),
      email: value('email'),
      company: value('company') || null,
      phone: value('phone') || null,
      service: value('service'),
      message: value('message'),
      meta: { page: location.pathname, referrer: document.referrer || null, utm, submittedAt: new Date().toISOString() },
      website: value('website')
    }

    sending = true
    button.setAttribute('aria-disabled', 'true')
    say('Sending')
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(20000)
      })
      if (res.status === 422) {
        const data = await res.json().catch(() => ({}))
        if (!reject(data.errors ?? {})) throw new Error('422 without field errors')
      } else if (!res.ok) {
        throw new Error(`HTTP ${res.status}`)
      } else {
        form.reset()
        say(form.dataset.sent)
        window.gtag?.('event', 'generate_lead', { service: payload.service })
      }
    } catch {
      say(form.dataset.failed)
    } finally {
      sending = false
      button.removeAttribute('aria-disabled')
    }
  }, true)
})
