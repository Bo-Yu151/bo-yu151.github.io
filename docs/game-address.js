// The game currently accepts address-bar visits but rejects links from other sites.
for (const group of document.querySelectorAll('.game-address')) {
  const address = group.querySelector('code')
  const status = group.querySelector('small')
  const button = group.querySelector('button')
  const en = document.documentElement.lang === 'en'
  const hint = status.textContent
  let reset
  button.hidden = false
  button.addEventListener('click', async () => {
    clearTimeout(reset)
    try {
      await navigator.clipboard.writeText(address.textContent)
      status.textContent = en ? 'Copied. Paste the URL into your address bar to play.' : '已复制，粘贴到浏览器地址栏即可打开。'
    } catch {
      const range = document.createRange()
      range.selectNodeContents(address)
      const selection = window.getSelection()
      selection.removeAllRanges()
      selection.addRange(range)
      status.textContent = en ? 'URL selected. Copy it and paste it into your address bar.' : '网址已选中，请手动复制到浏览器地址栏。'
    }
    reset = setTimeout(() => { status.textContent = hint }, 5000)
  })
}
