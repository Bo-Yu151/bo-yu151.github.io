function syncLinks() {
  for (const link of document.querySelectorAll('.language a, .back')) link.hash = location.hash
}
syncLinks()
window.addEventListener('hashchange', syncLinks)

const button = document.querySelector('button')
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
