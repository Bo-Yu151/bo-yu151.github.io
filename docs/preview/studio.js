const exhibits = {
  shepherd: {
    title: '牧羊犬', sub: '实时策略游戏里的 AI 搭档', link: '查看项目与实战记录',
    text: '用文字或语音布置战术，在战术板上调整部署，再加速推演。实战中可以随时下令，牧羊犬会按需编写、测试和更新技能脚本。赛后可以和它一起看回放、改战术。',
    reels: [
      ['战术预演', 'shepherd', '牧羊犬在沙盘上预演玩家的战术', true],
      ['实战节选', 'battle', '一局实战中的建设、集结、回防与反击', true]
    ]
  },
  holmes: {
    title: 'Holmes', sub: '侦探猫 · AI 调研与证据工作台', link: '查看完整卷宗与技术细节',
    text: '侦探猫一边讲解，一边在人物关系图和时间线上标出对应的证据。选中卡片问“这条的出处呢？”，就能在旁边查看摘录和原始链接。',
    reels: [
      ['旧版讲解', 'holmes-classic', '乔布斯卷宗的完整讲解', true],
      ['新版交互', 'holmes-brief', '乔布斯卷宗的语音讲解与卡片追问', true],
      ['人物卷宗', 'holmes-case', '人物卷宗中的关系和事件卡片'],
      ['时间线', 'holmes-timeline', '按年份排列的事件与作品'],
      ['行情调查', 'holmes-stock', '财报和历史行情调查视图']
    ]
  },
  muse: {
    title: 'Muse', link: '查看项目介绍',
    text: '一台可以聊天的黑胶唱机。Muse 能根据心情编排歌单，也能在听歌时讲解节奏和和声。',
    reels: [['', 'muse', 'Muse 黑胶点唱机', true]]
  },
  'word-auction': {
    title: '接龙拍卖场', sub: '把词语接龙变成一场拍卖', link: '查看项目介绍',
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
  const {title, sub, text, link, reels} = exhibits[key]
  const index = items.findIndex(el => el.hash === '#' + key)
  mark(items, index)
  get('title').textContent = title
  get('subtitle').hidden = !sub
  get('subtitle').textContent = sub || ''
  get('body').textContent = text
  get('detail').href = '../index.html#' + key
  get('detail').hidden = key === 'word-auction'
  get('game-address').hidden = key !== 'word-auction'
  get('options').classList.toggle('auction-options', key === 'word-auction')
  get('detail').textContent = link + ' ↗'
  const single = reels.length === 1
  get('options').parentElement.hidden = single
  const choices = single ? [] : reels.map(([label], i) => {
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
    const [label, file, description, isVideo] = reels[i]
    const asset = ext => '../media/' + file + ext + (key === 'holmes' && ext === '.mp4' ? '?v=presenter' : file === 'muse' ? '?v=conversation' : '')
    const cover = document.createElement(isVideo ? 'button' : 'a')
    const img = new Image()
    img.src = asset('.webp')
    img.alt = description
    cover.append(img)
    if (isVideo) {
      cover.type = 'button'
      cover.className = 'play'
      cover.setAttribute('aria-label', '播放' + title + label)
      cover.onclick = () => {
        const video = document.createElement('video')
        video.playsInline = video.controls = true
        video.setAttribute('aria-label', description)
        video.poster = img.src
        video.src = asset('.mp4')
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
    if (isVideo && direct) cover.click()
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
