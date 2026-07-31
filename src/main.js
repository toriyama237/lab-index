import './style.css'
import LABS from './labs.js'

const FILTERS = [
  { id: 'all', label: 'all' },
  { id: 'free', label: 'free' },
  { id: 'beginner', label: 'beginner' },
  { id: 'web', label: 'web' },
  { id: 'ctf', label: 'ctf' },
  { id: 'blue', label: 'blue team' },
  { id: 'self-host', label: 'self-host' },
  { id: 'reference', label: 'refs' },
]

const qEl = document.getElementById('q')
const filtersEl = document.getElementById('filters')
const gridEl = document.getElementById('grid')
const countEl = document.getElementById('count')
const clockEl = document.getElementById('clock')

let activeFilter = 'all'

function matches(lab, query, filter) {
  const hay = `${lab.name} ${lab.blurb} ${lab.tags.join(' ')} ${lab.level} ${lab.price} ${lab.vibe}`.toLowerCase()
  if (query && !hay.includes(query)) return false
  if (filter === 'all') return true
  if (filter === 'free') return lab.price === 'free' || lab.tags.includes('free') || lab.tags.includes('free-tier')
  return lab.tags.includes(filter) || lab.level === filter || lab.vibe === filter
}

function renderFilters() {
  filtersEl.innerHTML = FILTERS.map(
    (f) =>
      `<button class="chip ${f.id === activeFilter ? 'active' : ''}" type="button" data-filter="${f.id}">${f.label}</button>`,
  ).join('')
}

function render() {
  const query = qEl.value.trim().toLowerCase()
  const list = LABS.filter((lab) => matches(lab, query, activeFilter))
  countEl.textContent = `${list.length} lab${list.length > 1 ? 's' : ''}`

  if (!list.length) {
    gridEl.innerHTML = `<div class="empty">Aucun lab. Elargis la recherche, agent.</div>`
    return
  }

  gridEl.innerHTML = list
    .map(
      (lab, i) => `
      <a class="card" href="${lab.url}" target="_blank" rel="noreferrer" style="animation-delay:${i * 30}ms">
        <div class="card-top">
          <h2>${lab.name}</h2>
          <span class="badge">${lab.price}</span>
        </div>
        <p>${lab.blurb}</p>
        <div class="tags">
          ${lab.tags.slice(0, 4).map((t) => `<span class="tag">${t}</span>`).join('')}
        </div>
        <div class="card-foot">
          <span>${lab.level}</span>
          <span>${lab.vibe} // open</span>
        </div>
      </a>
    `,
    )
    .join('')
}

filtersEl.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-filter]')
  if (!btn) return
  activeFilter = btn.dataset.filter
  renderFilters()
  render()
})

qEl.addEventListener('input', render)

function tick() {
  const now = new Date()
  clockEl.textContent = now.toTimeString().slice(0, 8)
  requestAnimationFrame(() => setTimeout(tick, 250))
}

renderFilters()
render()
tick()
qEl.focus()
