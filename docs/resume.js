const language = document.querySelector('.language')
const back = document.querySelector('.back')
function syncBackLink() {
  back.hash = location.hash === '#skills' ? '' : location.hash
}
syncBackLink()
window.addEventListener('hashchange', syncBackLink)

language.addEventListener('submit', event => {
  event.preventDefault()
  const target = new URL(language.action)
  const blocks = [...document.querySelectorAll('.sheet [id]')]
  const anchor = document.getElementById(location.hash.slice(1))
  const visible = anchor && anchor.getBoundingClientRect().top < innerHeight &&
    anchor.getBoundingClientRect().bottom > 80
  const current = blocks.findLast(el => el.getBoundingClientRect().top <= 100)
  target.hash = visible ? anchor.id : current?.id || location.hash
  location.assign(target)
})

const button = document.querySelector('.focus-toggle')
const toolbar = document.querySelector('nav')
button.hidden = false
button.addEventListener('click', () => {
  toolbar.hidden = true
  document.body.classList.add('focus')
})
function leaveFocus() {
  if (!toolbar.hidden) return
  toolbar.hidden = false
  document.body.classList.remove('focus')
  button.focus({preventScroll:true})
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') leaveFocus()
})
document.addEventListener('click', e => {
  if (!toolbar.contains(e.target) && !e.target.closest('a')) leaveFocus()
})
