const navLinks = [...document.querySelectorAll('nav a')]
const sections = navLinks.map(a => document.querySelector(a.hash))
const tabs = [...document.querySelectorAll('.tabs a')]
const panels = tabs.map(a => document.querySelector(a.hash))

function markSection() {
  const bottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
  const current = bottom ? sections.length - 1 :
    sections.findLastIndex(section => section.getBoundingClientRect().top < window.innerHeight * .35)
  navLinks.forEach((a, i) => {
    if (i === current) a.setAttribute('aria-current', 'location')
    else a.removeAttribute('aria-current')
  })
}

function select(index) {
  tabs.forEach((tab, i) => {
    tab.tabIndex = i === index ? 0 : -1
    tab.setAttribute('aria-selected', String(i === index))
    panels[i].hidden = i !== index
  })
  markSection()
}

document.querySelector('.tabs').role = 'tablist'
tabs.forEach((tab, i) => {
  const panel = panels[i]
  tab.role = 'tab'
  tab.setAttribute('aria-controls', panel.id)
  panel.role = 'tabpanel'
  panel.tabIndex = 0
  panel.setAttribute('aria-labelledby', tab.id)
  tab.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button) return
    event.preventDefault()
    if (location.hash !== tab.hash) history.pushState(null, '', tab.hash)
    select(i)
  })
  tab.addEventListener('keydown', event => {
    const n = tabs.length
    const keys = {
      ArrowLeft: (i + n - 1) % n, ArrowRight: (i + 1) % n,
      Home: 0, End: n - 1, ' ': i
    }
    if (!Object.hasOwn(keys, event.key)) return
    event.preventDefault()
    const next = tabs[keys[event.key]]
    next.focus({preventScroll:true})
    next.click()
  })
})

function syncHash() {
  const i = tabs.findIndex(a => a.hash === location.hash)
  if (i !== -1) select(i)
  else if (!location.hash || location.hash === '#projects') select(0)
}

select(0)
syncHash()
window.addEventListener('hashchange', syncHash)
window.addEventListener('scroll', markSection, {passive:true})
window.addEventListener('resize', markSection)
window.addEventListener('load', markSection)

if (matchMedia('(prefers-reduced-motion: no-preference)').matches && !location.hash) {
  const greeting = document.querySelector('.greeting')
  const text = greeting.innerText.replace(/\n/g, ' ')
  const walker = document.createTreeWalker(greeting, NodeFilter.SHOW_TEXT)
  const chunks = []
  let offset = 0
  while (walker.nextNode()) {
    const node = walker.currentNode
    chunks.push({node, offset, value:node.data})
    offset += node.length
  }
  greeting.style.minHeight = greeting.offsetHeight + 'px'
  greeting.setAttribute('aria-label', text)
  const start = performance.now()
  function type(now) {
    const length = Math.max(3, Math.floor((now - start) / 27))
    for (const chunk of chunks) {
      chunk.node.data = chunk.value.slice(0, Math.max(0, length - chunk.offset))
    }
    greeting.querySelector('br').hidden = length < chunks.at(-1).offset
    if (length < offset) requestAnimationFrame(type)
    else greeting.style.removeProperty('min-height')
  }
  requestAnimationFrame(type)
}
