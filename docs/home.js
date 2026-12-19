const navLinks = [...document.querySelectorAll('nav a')]
const sections = navLinks.map(a => document.querySelector(a.hash))
const tabs = [...document.querySelectorAll('.tabs a')]
const panels = tabs.map(a => document.querySelector(a.hash))
const language = document.querySelector('.language')

function currentSection() {
  return sections.findLastIndex(section => section.getBoundingClientRect().top <= innerHeight * .34)
}

language.addEventListener('submit', event => {
  event.preventDefault()
  const target = new URL(language.action)
  const current = navLinks[currentSection()]?.hash
  target.hash = current === '#projects'
    ? tabs.find(tab => tab.getAttribute('aria-selected') === 'true')?.hash || current
    : current || location.hash
  location.assign(target)
})

function markSection() {
  const current = currentSection()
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
  else markSection()
}

select(0)
syncHash()
window.addEventListener('hashchange', syncHash)
window.addEventListener('scroll', markSection, {passive:true})
window.addEventListener('resize', markSection)
window.addEventListener('load', markSection)


const motion = matchMedia('(prefers-reduced-motion: no-preference)')
if (motion.matches && 'IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue
      target.classList.remove('waiting')
      reveal.unobserve(target)
    }
  }, {threshold:.05, rootMargin:'0px 0px -40px 0px'})
  const blocks = [document.querySelector('.intro'), ...sections]
  blocks.forEach((block, index) => {
    block.style.setProperty('--delay', (index * 100) + 'ms')
    block.classList.add('reveal', 'waiting')
    reveal.observe(block)
  })
}

const typing = document.querySelector('.greeting')
const sentences = JSON.parse(document.querySelector('#lines').textContent)
let timer, line = 0, count = 0
function write(length) {
  const parts = []
  for (const [style, text] of sentences[line]) {
    if (length <= 0) break
    const part = document.createElement('span')
    part.className = style
    part.textContent = text.slice(0, length)
    parts.push(part)
    length -= text.length
  }
  typing.replaceChildren(...parts)
}
function type() {
  const total = sentences[line].reduce((n, part) => n + part[1].length, 0)
  write(++count)
  timer = count < total ? setTimeout(type, 30 + Math.random()*40) : setTimeout(erase, 2000)
}
function erase() {
  write(--count)
  if (count > 0) {
    timer = setTimeout(erase, 20 + Math.random()*15)
  } else {
    line = (line+1) % sentences.length
    timer = setTimeout(type, 400)
  }
}
// Keep the sections below the typewriter still as sentences wrap and erase.
function reserveSpace() {
  typing.style.minHeight = ''
  if (!motion.matches) return
  const measure = typing.cloneNode(false)
  measure.style.cssText = 'position:absolute;visibility:hidden;width:' + typing.offsetWidth + 'px'
  typing.after(measure)
  const heights = sentences.map(parts => {
    measure.textContent = parts.map(([, text]) => text).join('')
    return measure.offsetHeight
  })
  measure.remove()
  typing.style.minHeight = Math.max(...heights) + 'px'
}
window.addEventListener('resize', reserveSpace)
function play() {
  reserveSpace()
  clearTimeout(timer)
  line = count = 0
  if (motion.matches) {
    write(0)
    timer = setTimeout(type, 600)
  } else write(Infinity)
}
motion.addEventListener('change', play)
play()
