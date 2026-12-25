'use strict'

const $ = selector => document.querySelector(selector)
const all = selector => Array.from(document.querySelectorAll(selector))
const feature = $('.feature')
const slides = all('[data-slide]')
const dots = all('[data-position]')
let current = 0

function show(position) {
  current = (position + slides.length) % slides.length
  slides.forEach((slide, i) => { slide.inert = i !== current })
  dots.forEach((dot, i) => dot.setAttribute('aria-pressed', String(i === current)))
  const dot = dots[current]
  if (dot) {
    const row = dot.parentElement
    row.scrollLeft = dot.offsetLeft - (row.clientWidth - dot.offsetWidth) / 2
  }
}

for (const button of all('[data-step]')) {
  button.onclick = () => show(current + Number(button.dataset.step))
}
for (const dot of dots) dot.onclick = () => show(Number(dot.dataset.position))
feature.addEventListener('keydown', event => {
  if (!['ArrowLeft', 'ArrowRight'].includes(event.key) || slides.length === 1) return
  event.preventDefault()
  show(current + (event.key === 'ArrowRight' ? 1 : -1))
  if (event.target.matches('[data-position]')) dots[current].focus({ preventScroll: true })
  if (event.target.matches('.btn')) {
    const target = event.target.matches('.primary') ? '.primary' : '.secondary'
    slides[current].querySelector(target).focus({ preventScroll: true })
  }
})
let touchStart
feature.addEventListener('touchstart', event => {
  touchStart = event.touches.length === 1 ? event.touches[0] : null
}, { passive: true })
feature.addEventListener('touchcancel', () => { touchStart = null })
feature.addEventListener('touchend', event => {
  if (!touchStart || slides.length < 2) return
  const dx = event.changedTouches[0].clientX - touchStart.clientX
  const dy = event.changedTouches[0].clientY - touchStart.clientY
  if (Math.abs(dx) > 55 && Math.abs(dx) > 1.6 * Math.abs(dy)) show(current + (dx < 0 ? 1 : -1))
  touchStart = null
}, { passive: true })

const cards = all('[data-card]')
const genre = $('#genre')
function filter() {
  let count = 0
  for (const card of cards) {
    card.hidden = Boolean(genre.value && genre.value !== card.dataset.genre)
    if (!card.hidden) count++
  }
  $('#count').textContent = String(count).padStart(2, '0')
}
genre.onchange = filter
window.addEventListener('pageshow', filter)
for (const button of all('[data-view]')) {
  button.onclick = () => {
    $('#games').classList.toggle('list', button.dataset.view === 'list')
    all('[data-view]').forEach(b => b.setAttribute('aria-pressed', String(b === button)))
  }
}

const viewer = $('#viewer')
const archive = $('#archive')
const routes = ['home', 'journal', 'about']
const details = new Map(all('[data-detail]').map(entry => [entry.id, entry]))
const initialTitle = document.title
let opener

function route() {
  const id = location.hash.slice(1)
  const entry = details.get(id)
  const page = routes.includes(id) ? id : entry && history.state?.from === 'journal' ? 'journal' : 'home'
  for (const name of routes) {
    document.getElementById(name).hidden = page !== name
    const nav = $('nav a[href="#' + name + '"]')
    if (page === name) nav.setAttribute('aria-current', 'page')
    else nav.removeAttribute('aria-current')
  }
  const currentEntry = viewer.firstElementChild
  if (currentEntry && currentEntry !== entry) {
    viewer.close()
    archive.append(currentEntry)
    opener?.focus({ preventScroll: true })
    opener = null
  }
  if (entry) {
    document.title = entry.querySelector('h2').textContent + ' · ' + initialTitle
    if (!viewer.open) {
      entry.querySelector('output').textContent = ''
      viewer.append(entry)
      viewer.setAttribute('aria-label', entry.querySelector('h2').textContent + '游戏档案')
      viewer.showModal()
      viewer.scrollTop = 0
    }
    return
  }
  document.title = page === 'home' ? initialTitle : $('#' + page + ' h1').textContent + ' · ' + initialTitle
  if (!currentEntry && id !== 'library') {
    window.scrollTo(0, 0)
    if (page !== 'home') $('#' + page + ' h1').focus({ preventScroll: true })
  }
}

function closeEntry() {
  if (history.state?.from) history.back()
  else {
    history.replaceState(null, '', location.pathname + location.search)
    route()
  }
}

document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]')
  if (!link || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || event.button !== 0) return
  const entry = details.get(link.hash.slice(1))
  if (entry) {
    event.preventDefault()
    opener = link
    history.pushState({ from: $('#journal').hidden ? 'home' : 'journal' }, '', link.hash)
    route()
  } else if (link.classList.contains('close')) {
    event.preventDefault()
    closeEntry()
  }
})
viewer.addEventListener('cancel', event => {
  event.preventDefault()
  closeEntry()
})
viewer.addEventListener('click', async event => {
  if (event.target === viewer) {
    const { left, top, right, bottom } = viewer.getBoundingClientRect()
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) closeEntry()
  }
  if (!event.target.closest('.share')) return
  const response = viewer.querySelector('output')
  try {
    await navigator.clipboard.writeText(location.href)
    response.textContent = '档案链接已复制'
  } catch {
    response.textContent = '复制此链接即可分享　' + location.href
  }
})
window.addEventListener('hashchange', route)
document.documentElement.classList.add('enhanced')
route()
