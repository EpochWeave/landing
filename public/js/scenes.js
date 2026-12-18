// Plays the app recordings on the homepage and /solutions/* (app/components/solution). Each scene is a real HTML
// interface at 1280 px, driven by a script in scene-scripts.js: a pointer moves, text is typed, data lands.
// Wide screens show the whole app. Smaller ones show part of it and the camera follows the action.
import { scripts } from './scene-scripts.js'

const still = matchMedia('(prefers-reduced-motion: reduce)').matches
const STOP = Symbol('stop')
const ease = t => t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2
const POINTER = '<svg viewBox="0 0 24 24" width="24" height="24"><path d="M5 2.500v16.200l4.300-3.900 2.700 6.100 2.900-1.300-2.700-6h5.900z" fill="#111820" stroke="#fff" stroke-width="1.500" stroke-linejoin="round"/></svg>'

document.querySelectorAll('[data-scene]').forEach((root) => {
  const script = scripts[root.dataset.scene]
  const view = root.querySelector('.scene__view')
  const app = root.querySelector('.scene__app')
  const button = root.querySelector('.scene__toggle')
  if (!script || !view || !app) return
  const first = app.innerHTML
  const WIDTH = app.offsetWidth // 1280 for most apps; the homepage desk is wider
  const height = app.offsetHeight

  // ---- camera
  let scale = 1
  let wide = true
  let target = null
  const box = (el) => {
    const a = app.getBoundingClientRect()
    const b = el.getBoundingClientRect()
    const k = a.width / WIDTH // the scale right now, also halfway through a camera move
    return { x: (b.left - a.left) / k, y: (b.top - a.top) / k, w: b.width / k, h: b.height / k }
  }
  const aim = () => {
    let x = 0
    let y = 0
    if (!wide && target?.isConnected) {
      const t = box(target)
      // Zoom so the thing in view fits the width, within what stays readable.
      scale = Math.max(0.58, view.clientHeight / height, Math.min(view.clientWidth < 600 ? 0.94 : 0.75, view.clientWidth / (t.w + 24)))
      const vw = view.clientWidth / scale
      const vh = view.clientHeight / scale
      const clamp = (v, max) => Math.max(0, Math.min(v, Math.max(0, max)))
      x = clamp(t.w > vw - 24 ? t.x - 12 : t.x + t.w / 2 - vw / 2, WIDTH - vw)
      y = clamp(t.h > vh - 24 ? t.y - 12 : t.y + t.h / 2 - vh / 2, height - vh)
    } else if (wide && target?.isConnected && view.clientHeight < height * scale - 1) {
      // A wide view shorter than the app: the whole width shows and the camera only moves up and down.
      const t = box(target)
      const vh = view.clientHeight / scale
      y = Math.max(0, Math.min(t.h > vh - 24 ? t.y - 12 : t.y + t.h / 2 - vh / 2, height - vh))
    }
    app.style.transform = `translate(${-x * scale}px, ${-y * scale}px) scale(${scale})`
  }
  const fit = () => {
    const w = view.clientWidth
    wide = w >= WIDTH * 0.6875 // 880 for a 1280 app: below that the text gets too small to read whole
    scale = wide ? w / WIDTH : 0.86
    aim()
  }

  // ---- time: everything waits on this clock, so pausing freezes the whole scene
  const tasks = new Set()
  let playing = false
  let last = 0
  const frame = (now) => {
    if (!playing) return
    const dt = Math.min(now - last, 60)
    last = now
    for (const task of [...tasks]) {
      task.at += dt
      task.step?.(Math.min(1, task.at / task.ms))
      if (task.at >= task.ms) {
        tasks.delete(task)
        task.resolve()
      }
    }
    requestAnimationFrame(frame)
  }
  const run = (ms, step) => {
    if (still) {
      step?.(1)
      return Promise.resolve()
    }
    return new Promise((resolve, reject) => tasks.add({ at: 0, ms, step, resolve, reject }))
  }

  // ---- what a script can do
  const $ = target => typeof target === 'string' ? app.querySelector(target) : target
  let pointer
  let at = { x: 760, y: 520 }
  const kit = {
    $,
    all: selector => [...app.querySelectorAll(selector)],
    wait: ms => run(ms),
    on: (...items) => items.forEach(item => $(item).classList.add('on')),
    off: (...items) => items.forEach(item => $(item).classList.remove('on')),
    add: (item, ...names) => $(item).classList.add(...names),
    drop: (item, ...names) => $(item).classList.remove(...names),
    set: (item, text) => { $(item).textContent = text },
    look: (item) => {
      target = $(item)
      aim()
    },
    async point(item, dx = 0.5, dy = 0.5) {
      const to = box($(item))
      const from = { ...at }
      const x = to.x + to.w * dx
      const y = to.y + to.h * dy
      pointer.classList.add('on')
      await run(Math.max(380, Math.min(950, Math.hypot(x - from.x, y - from.y) * 1.3)), (t) => {
        const k = ease(t)
        at = { x: from.x + (x - from.x) * k, y: from.y + (y - from.y) * k - Math.sin(k * Math.PI) * 18 }
        pointer.style.transform = `translate(${at.x - 5}px, ${at.y - 2}px)`
      })
    },
    async click(item, dx, dy) {
      await kit.point(item, dx, dy)
      await run(160)
      pointer.classList.add('is-down')
      $(item).classList.add('is-press')
      await run(140)
      pointer.classList.remove('is-down')
      $(item).classList.remove('is-press')
      await run(120)
    },
    away: () => pointer.classList.remove('on'),
    async type(item, text, ms = 38) {
      const el = $(item)
      el.classList.add('is-typing')
      await run(text.length * ms, (t) => { el.textContent = text.slice(0, Math.ceil(t * text.length)) })
      el.classList.remove('is-typing')
    },
    // Words that are already in the markup appear one after another, without moving the layout.
    async say(item, ms = 60) {
      const el = $(item)
      el.classList.add('on')
      if (still) return
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
      const texts = []
      while (walker.nextNode()) if (walker.currentNode.data.trim()) texts.push(walker.currentNode)
      const words = texts.flatMap((node) => {
        const parts = node.data.split(/(?<=\s)/).map((part) => {
          const word = document.createElement('span')
          word.className = 'scene__word'
          word.textContent = part
          return word
        })
        node.replaceWith(...parts)
        return parts
      })
      let shown = 0
      await run(words.length * ms, (t) => {
        while (shown < Math.ceil(t * words.length)) words[shown++].classList.add('on')
      })
    },
    roll: (item, from, to, ms, format) => run(ms, (t) => { $(item).textContent = format(from + (to - from) * (1 - (1 - t) ** 3)) }),
    // A call timer that runs until the scene calls the returned function. People talk slower than the words appear, so it runs faster.
    timer(item, start) {
      let live = true
      const tick = (s) => {
        if (live) $(item).textContent = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`
      }
      tick(still ? 41 : start)
      if (!still) run(120000, t => tick(start + t * 210)).catch(() => {})
      return () => { live = false }
    }
  }

  const reset = () => {
    app.innerHTML = first
    // The page is delivered showing the finished screen: go back to the first frame.
    app.querySelectorAll('[data-start]').forEach((el) => { el.textContent = el.dataset.start })
    app.querySelectorAll('[data-drop]').forEach(el => el.classList.remove(...el.dataset.drop.split(' ')))
    pointer = document.createElement('i')
    pointer.className = 'scene__pointer'
    pointer.innerHTML = POINTER
    pointer.style.transform = `translate(${at.x}px, ${at.y}px)`
    app.append(pointer)
    target = app.querySelector('[data-first]')
    fit()
  }
  const loop = async () => {
    try {
      for (;;) {
        for (const task of tasks) task.reject(STOP)
        tasks.clear()
        reset()
        app.classList.remove('is-out')
        await run(500)
        await script(kit)
        if (still) {
          pointer.remove()
          return
        }
        await run(4500)
        app.classList.add('is-out')
        await run(400)
      }
    } catch (error) {
      if (error !== STOP) throw error
    }
  }

  // ---- start, pause, resume
  let wanted = true
  let visible = false
  const sync = () => {
    const go = wanted && visible && !document.hidden
    if (go !== playing) {
      playing = go
      app.classList.toggle('is-paused', !go)
      if (go) {
        last = performance.now()
        requestAnimationFrame(frame)
      }
    }
    if (!button) return
    button.lastElementChild.textContent = wanted ? 'Pause' : 'Play'
    button.classList.toggle('is-off', !wanted)
  }
  app.classList.add('is-live')
  fit()
  new ResizeObserver(fit).observe(view)
  loop()
  if (still) return
  button.hidden = false
  button.addEventListener('click', () => {
    wanted = !wanted
    sync()
  })
  document.addEventListener('visibilitychange', sync)
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    sync()
  }, { threshold: 0.15 }).observe(view)
})
