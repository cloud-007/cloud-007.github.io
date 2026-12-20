import { slides, chapters, resolveSlide, number, title } from './slides.js'
import { pad, icon, btn, tool, canvas } from './render.js'
import { saves, put } from './guide.js'

const $ = selector => document.querySelector(selector)
const modal = $('#modal')
const total = slides.length
const state = { term: 0, questions: [], phase: 'revealed' }
const index = () => number(state.slide)
let timer

const saveButton = () =>
  tool(
    'save',
    'save',
    saves().includes(state.slide) ? 'Unsave slide' : 'Save slide',
    '',
    saves().includes(state.slide) ? 'selected' : '',
  )
const fullscreen = () => tool('full', 'full', document.fullscreenElement ? 'Exit fullscreen' : 'Fullscreen')
const counter = () => `<span class="counter"><b>${pad(index())}</b> / ${total}</span>`
const progress = () => `<div class="progress"><i style="width:${(100 * index()) / total}%"></i></div>`
const prev = () =>
  btn(
    'prev',
    icon('prev') + '<span>Previous</span>',
    '',
    'outline',
    'aria-label="Previous slide" ' + (index() === 1 ? 'disabled' : ''),
  )
const next = () =>
  btn(
    'next',
    '<span>Next</span>' + icon('next'),
    '',
    'primary',
    'aria-label="Next slide" ' + (index() === total ? 'disabled' : ''),
  )
function toast(t) {
  $('#toast').textContent = t
  clearTimeout(timer)
  timer = setTimeout(() => ($('#toast').textContent = ''), 3200)
}
function show(html) {
  modal.innerHTML = tool('dismiss', 'close', 'Close') + html
  modal.showModal()
  modal.scrollTop = 0
}
function overview() {
  show(
    '<h2>Slide overview</h2>' +
      slides
        .map(
          (s, i) =>
            (s.chapter !== slides[i - 1]?.chapter ? `<h3>${chapters[s.chapter]}</h3>` : '') +
            btn('jump', `<b>${pad(i + 1)}</b>${s.title}`, s.id, s.id === state.slide ? 'selected' : 'quiet'),
        )
        .join(''),
  )
  modal.querySelector('.selected')?.scrollIntoView({ block: 'center' })
}

function render() {
  const slide = resolveSlide(location.hash.slice(1)) || slides[0]
  state.slide = slide.id
  document.title = slide.title + ' · ' + (index() === 1 ? 'LU Alumni Series' : title)
  $('.screen').innerHTML = canvas(slide, state, true)
  controls()
}

function controls() {
  const focused = document.activeElement?.dataset.action
  $('footer').innerHTML = [
    progress(), '<a class="tool" href="/#talks" title="Back to Talks" aria-label="Back to Talks">' + icon('prev') + '</a>',
    tool('overview', 'grid', 'Slide overview'), counter(),
    '<span class="pace">Self-paced</span><div class="spacer"></div>',
    saveButton(), tool('direct', 'link', 'Copy slide link'),
    '<a href="guide/" class="tool" title="Study guide" aria-label="Study guide">' + icon('guide') + '</a>',
    document.fullscreenEnabled ? fullscreen() : '', prev(), next()
  ].join('')
  if (focused) $('footer [data-action="' + focused + '"]')?.focus({ preventScroll: true })
}

function move(id) {
  if (id) location.hash = id
}

async function full() {
  try {
    if (document.fullscreenElement) await document.exitFullscreen()
    else if (document.fullscreenEnabled) await document.documentElement.requestFullscreen()
  } catch { toast('Fullscreen unavailable') }
}

document.addEventListener('click', async event => {
  const button = event.target.closest('[data-action]')
  if (!button) return
  const { action, value } = button.dataset
  if (action === 'overview') overview()
  if (action === 'dismiss' || action === 'jump') modal.close()
  if (action === 'jump') move(value)
  if (action === 'full') full()
  if (action === 'prev') move(slides[index() - 2]?.id)
  if (action === 'next') move(slides[index()]?.id)
  if (action === 'direct') {
    const link = new URL('./#' + state.slide, location.href).href
    try {
      await navigator.clipboard.writeText(link)
      toast('Slide link copied')
    } catch { window.prompt('Copy slide link', link) }
  }
  if (action === 'save') {
    const old = saves()
    const removing = old.includes(state.slide)
    put('saved', removing ? old.filter(id => id !== state.slide) : [...old, state.slide])
    toast(removing ? 'Bookmark removed' : 'Saved in your study guide')
    controls()
  }
})
document.addEventListener('keydown', event => {
  if (event.ctrlKey || event.altKey || event.metaKey || modal.open) return
  const key = event.key.toLowerCase()
  if (key === 'o') overview()
  if (key === 'f') full()
  if (key === ' ' && event.target.matches('button,a')) return
  if (['arrowleft','arrowright',' ','home','end'].includes(key)) {
    event.preventDefault()
    if (key === 'home' || key === 'end') move(key === 'home' ? slides[0].id : slides.at(-1).id)
    else move(slides[index() + (key === 'arrowleft' ? -2 : 0)]?.id)
  }
})
let start
addEventListener(
  'touchstart',
  (e) => {
    start = e.touches.length === 1 && !modal.open ? e.touches[0] : null
  },
  { passive: true },
)
addEventListener(
  'touchend',
  (e) => {
    if (!start) return
    const x = e.changedTouches[0].clientX - start.clientX,
      y = e.changedTouches[0].clientY - start.clientY
    if (Math.abs(x) > 55 && Math.abs(x) > Math.abs(y) * 1.5) move(slides[index() + (x < 0 ? 0 : -2)]?.id)
    start = null
  },
  { passive: true },
)

addEventListener('hashchange', render)
addEventListener('pageshow', controls)
document.addEventListener('fullscreenchange', controls)
render()
