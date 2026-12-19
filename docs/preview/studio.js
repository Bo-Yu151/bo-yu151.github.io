const exhibits = {
  shepherd: {
    title: '牧羊犬', sub: '实时策略游戏里的 AI 搭档', link: '查看项目与实战记录',
    text: '你教它一套打法，它先在沙盘上演给你看。看它怎样派兵探路、集结进攻，又在基地遇袭时掉头回防。',
    reels: [
      ['战术预演', 'shepherd', '牧羊犬在沙盘上预演玩家的战术', '00:18'],
      ['实战节选', 'battle', '一局实战中的建设、集结、回防与反击', '00:57']
    ]
  },
  holmes: {
    title: 'Holmes', sub: '把调研资料铺到一张画布上', link: '查看完整卷宗与技术细节',
    text: '调查一个人时，时间、作品和人物关系常常散落在不同报道里。Holmes 把它们连成一张图，点开事件就能回到原始出处。',
    reels: [
      ['人物卷宗', 'holmes-case', '人物卷宗中的关系和事件卡片'],
      ['时间线', 'holmes-timeline', '按年份排列的事件与作品'],
      ['行情调查', 'holmes-stock', '财报和历史行情调查视图']
    ]
  },
  muse: {
    title: 'Muse', sub: '从歌单到唱盘', link: '查看歌单、取碟细节与项目介绍',
    text: '在「黄昏散步」里按下播放，唱片环转到第一首。机械臂取碟、翻面、落针，小臂把接下来的歌排好。试着跳到换碟那一段，看它怎样收回旧唱片、送上下一张。录屏使用示例曲库。',
    reels: [
      ['选择歌单', 'muse', '在黑胶点唱机里选择「黄昏散步」歌单', '00:26', 0],
      ['取碟落针', 'muse', '机械臂取出唱片并放上转盘', '00:26', 6],
      ['播放换碟', 'muse', '拖动播放进度，再切换到下一张唱片', '00:26', 15.8]
    ]
  },
  'word-auction': {
    title: '接龙拍卖场', sub: '把词语接龙变成一场拍卖', link: '进入游戏', url: 'https://holmesagent.com/',
    text: '对手刚出了「鸡腿」，你可以接「推土机」。只要读音接得上，拍品就从餐桌跳到了工地。AI 给每件拍品估价，五轮后按双方总价决出胜负。',
    reels: [
      ['拍品估价', 'auction-price', '推土机的游戏估价为 50 万'],
      ['接词输入', 'auction-turn', '用推土机接鸡腿'],
      ['拍卖记录', 'auction-ledger', '双方总价和拍卖记录'],
      ['胜负结算', 'auction-result', '本局胜负和新成就'],
      ['游戏首页', 'auction', '挥金如土首页'],
      ['接龙规则', 'auction-guide', '按尾字的读音接词'],
      ['玩法选择', 'auction-modes', '单人、同屏和在线对战'],
      ['开局设置', 'auction-setup', '单人挑战的开局设置'],
      ['常客名录', 'auction-guests', '常客的偏好与估价倍率']
    ]
  }
}

const get = id => document.getElementById(id)
const screenArea = get('screen')
const items = Array.from(document.querySelectorAll('.strip a'))
for (const item of items) item.href = item.hash
let selected
function pause() { screenArea.querySelector('video')?.pause() }
document.addEventListener('visibilitychange', () => { if (document.hidden) pause() })
window.addEventListener('pagehide', pause)
function mark(list, index) {
  list.forEach((el, i) => {
    if (i === index) el.setAttribute('aria-current', 'true')
    else el.removeAttribute('aria-current')
  })
}

function select(key) {
  if (!Object.hasOwn(exhibits, key) || selected === key) return
  selected = key
  const {title, sub, text, link, url, reels} = exhibits[key]
  const index = items.findIndex(el => el.hash === '#' + key)
  mark(items, index)
  get('title').textContent = title
  get('subtitle').textContent = sub
  get('body').textContent = text
  get('detail').href = url || '../index.html#' + key
  get('detail').target = url ? '_blank' : '_self'
  get('detail').rel = url ? 'noopener noreferrer' : ''
  get('options').classList.toggle('auction-options', key === 'word-auction')
  get('detail').textContent = link + ' ↗'
  const choices = reels.map(([label], i) => {
    const button = document.createElement('button')
    button.type = 'button'
    button.textContent = label
    button.onclick = () => show(i, true)
    return button
  })
  get('options').replaceChildren(...choices)

  function show(i, direct = false) {
    pause()
    mark(choices, i)
    const [label, file, description, duration, offset = 0] = reels[i]
    const asset = ext => '../media/' + file + ext + (file === 'muse' ? '?v=vinyl' : '')
    get('medium').textContent = '0' + (index + 1) + ' / 04　' + (duration ? '录屏' : '界面实拍')
    get('duration').textContent = duration ? duration + ' · 静音' : '0' + (i+1) + ' / 0' + reels.length
    const cover = document.createElement(duration ? 'button' : 'a')
    const img = new Image()
    img.src = asset('.webp')
    img.alt = description
    cover.append(img)
    if (duration) {
      cover.type = 'button'
      cover.className = 'play'
      cover.setAttribute('aria-label', '播放' + title + label)
      cover.onclick = () => {
        const video = document.createElement('video')
        video.playsInline = video.controls = true
        video.setAttribute('aria-label', description)
        video.poster = img.src
        video.src = asset('.mp4')
        video.currentTime = offset
        if (reels.every(reel => reel[1] === file)) {
          video.addEventListener('timeupdate', () => {
            mark(choices, reels.findLastIndex(reel => video.currentTime >= (reel[4] || 0)))
          })
        }
        screenArea.replaceChildren(video)
        if (!direct) video.focus({preventScroll:true})
        video.play().catch(error => {
          if (!video.isConnected || error.name === 'AbortError' || error.name === 'NotAllowedError') return
          const fallback = document.createElement('a')
          fallback.href = video.src
          fallback.textContent = '打开原视频 ↗'
          screenArea.replaceChildren(fallback)
        })
      }
    } else {
      cover.href = img.src
      cover.target = '_blank'
      cover.rel = 'noopener'
      cover.className = 'zoom'
      cover.setAttribute('aria-label', '放大查看' + description)
    }
    screenArea.replaceChildren(cover)
    if (duration && direct) cover.click()
  }
  show(0)
}

function sync() {
  const hash = location.hash.slice(1)
  if (Object.hasOwn(exhibits, hash)) select(hash)
  else if (!hash || !selected) select('shepherd')
}
items.forEach(item => item.addEventListener('click', event => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button) return
  event.preventDefault()
  if (location.hash !== item.hash) history.pushState(null, '', item.hash)
  sync()
  if (document.querySelector('.feature').getBoundingClientRect().top < -40) {
    document.querySelector('.feature').scrollIntoView({block:'start'})
  }
}))
window.addEventListener('hashchange', sync)
sync()
