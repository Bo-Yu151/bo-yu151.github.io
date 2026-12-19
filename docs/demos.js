(() => {
  const asset = (name, ext = 'webp') => 'media/' + name + '.' + ext + (name === 'muse' ? '?v=vinyl' : '')

  function node(tag, className, text) {
    const el = document.createElement(tag)
    if (className) el.className = className
    if (text) el.textContent = text
    return el
  }

  function button(label, action, className) {
    const el = node('button', className, label)
    el.type = 'button'
    el.addEventListener('click', action)
    return el
  }

  function mount(id, title) {
    const project = document.getElementById(id)
    const demo = node('div', 'demo')
    demo.setAttribute('role', 'group')
    demo.setAttribute('aria-label', title)
    const stage = node('div', 'demo-stage')
    const controls = node('div', 'demo-controls')
    demo.append(stage, controls)
    project.querySelector('.project-content > p').after(demo)
    return {stage, controls}
  }

  function choices(names, action, className = '') {
    const group = node('div', 'demo-choices ' + className)
    const buttons = names.map((name, i) => button(name, () => action(i)))
    group.append(...buttons)
    const mark = i => buttons.forEach((el, j) => el.setAttribute('aria-pressed', String(j === i)))
    mark(0)
    return {group, mark}
  }

  // Use the same image and caption in the inline and expanded views.
  const dialog = node('dialog', 'demo-dialog')
  const zoom = node('img')
  const viewer = node('div', 'demo-viewport')
  const toolbar = node('div', 'demo-toolbar')
  const caption = node('span')
  function fit() {
    viewer.classList.remove('actual')
    size.textContent = '原始大小'
    viewer.scrollTo(0, 0)
  }
  const size = button('原始大小', () => {
    if (viewer.classList.contains('actual')) return fit()
    viewer.classList.add('actual')
    size.textContent = '适应窗口'
    viewer.scrollLeft = (viewer.scrollWidth - viewer.clientWidth) / 2
    viewer.scrollTop = (viewer.scrollHeight - viewer.clientHeight) / 2
  })
  viewer.append(zoom)
  toolbar.append(caption, size, button('关闭', () => dialog.close()))
  dialog.append(toolbar, viewer)
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close() })
  document.body.append(dialog)

  function expandImage(src, description) {
    zoom.src = src
    zoom.alt = caption.textContent = description
    fit()
    dialog.showModal()
  }

  function still(stage, name, description) {
    const image = node('img')
    image.src = asset(name)
    image.alt = description
    image.loading = 'lazy'
    const open = button('', () => expandImage(image.src, description), 'demo-still')
    open.setAttribute('aria-label', '放大查看' + description)
    open.append(image, node('span', 'demo-expand', '放大 ↗'))
    stage.replaceChildren(open)
  }

  function watch(stage, name, label, chapters, onTime) {
    const video = node('video')
    video.playsInline = true
    video.preload = 'none'
    video.setAttribute('aria-label', label)
    const cover = button('', () => jump(0), 'demo-cover')
    cover.setAttribute('aria-label', '播放' + label)
    const poster = node('img')
    poster.alt = ''
    poster.loading = 'lazy'
    poster.src = asset(name)
    cover.append(poster)
    stage.replaceChildren(cover)
    function jump(i) {
      if (!video.isConnected) {
        video.poster = poster.src
        video.src = asset(name, 'mp4')
        video.controls = true
        stage.replaceChildren(video)
        if (document.activeElement === document.body) video.focus({preventScroll:true})
      }
      if (stage.getBoundingClientRect().top < 0) stage.scrollIntoView({block:'nearest'})
      video.currentTime = chapters[i][0] + 0.08
      video.play().catch(error => {
        if (error.name === 'AbortError' || !video.isConnected) return
        const link = node('a', 'demo-fallback', '打开原视频 ↗')
        link.href = video.src
        stage.replaceChildren(link)
      })
    }
    const list = choices(chapters.map(ch => ch[1]), jump, 'demo-chapters')
    let last = -1
    function sync() {
      const i = Math.max(0, chapters.findLastIndex(ch => video.currentTime >= ch[0]))
      if (i === last) return
      list.mark(i)
      if (onTime) onTime(i)
      last = i
    }
    video.addEventListener('timeupdate', sync)
    video.addEventListener('seeked', sync)
    sync()
    return list.group
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) document.querySelectorAll('.demo video').forEach(v => v.pause())
  })
  const onPanelChange = new MutationObserver(records => {
    for (const {target} of records) {
      if (target.hidden) target.querySelector('video')?.pause()
    }
  })
  for (const panel of document.querySelectorAll('article.project')) {
    onPanelChange.observe(panel, {attributes:true, attributeFilter:['hidden']})
  }

  function gallery(id, items, title, label) {
    const {stage, controls} = mount(id, title)
    const detail = node('div', 'demo-copy')
    detail.setAttribute('aria-live', 'polite')
    const picker = choices(items.map(item => item[0]), select, 'demo-gallery')
    controls.append(node('div', 'demo-meta', label), node('h4', '', title), picker.group, detail)
    function select(i) {
      const [, file, alt, text] = items[i]
      picker.mark(i)
      still(stage, file, alt)
      detail.textContent = text
    }
    select(0)
  }

  gallery('holmes', [
    ['调查入口', 'holmes-entry', '侦探猫的调查输入框', '输入“调查乔布斯”，从人物的生平、合作关系和作品三个方向整理线索。点「人物卷宗」看调查结果。'],
    ['人物卷宗', 'holmes-case', '乔布斯人物卷宗全图', '人物卡放在画布中央。左侧是合作伙伴和家人，右侧是关键事件，底部的年份串起了整个调查。'],
    ['人物关系', 'holmes-people', '人物关系图的分镜讲解', '切到讲解模式，镜头停在乔布斯与沃兹尼亚克等人的连线上。字幕和下面的进度点对应同一段讲解。'],
    ['事件时间线', 'holmes-timeline', '按时间排列的事件卡片', '时间线把散落的事件排到同一根轴上。沿年份定位到一张卡片，就能把当年的产品和公司变化放在一起读。'],
    ['行情调查', 'holmes-stock', '伊顿公司的历史行情快照', '换一个调查对象，先从伊顿公司的历史行情中选一段波动，再对照同期财报与新闻。图中为存档数据。']
  ], '从一个问题到一份卷宗', '界面实拍 · 5 个视图')

  function muse() {
    const {stage, controls} = mount('muse', 'Muse 黑胶点唱机使用演示')
    const chapters = [
      [0, '选择歌单', '打开歌单，选中「黄昏散步」，点击「播放整个清单」，把六首歌加入播放队列。'],
      [6, '取碟落针', '唱片环转到《落日航线》，机械臂取出唱片、翻转并放上转盘。唱针落下后，小臂接着整理后面的唱片。'],
      [15.8, '播放换碟', '拖动进度条，再点下一首。曲目切到《微光》，机械臂收回上一张唱片，换上新碟。']
    ]
    const description = node('div', 'demo-copy')
    const list = watch(stage, 'muse', 'Muse 黑胶点唱机，从选择歌单到机械臂换碟，静音录屏',
      chapters, i => { description.textContent = chapters[i][2] })
    const shots = node('div', 'muse-shots')
    for (const [name, label, alt] of [
      ['muse-playlist', '歌单', '「黄昏散步」歌单与曲目列表'],
      ['muse-pickup', '取碟', '机械臂从唱片环取出《落日航线》']
    ]) {
      const image = node('img')
      image.loading = 'lazy'
      image.alt = ''
      image.src = asset(name)
      const open = button('', () => {
        stage.querySelector('video')?.pause()
        expandImage(image.src, alt)
      })
      open.setAttribute('aria-label', '放大查看' + label)
      open.append(image, node('span', '', label + ' ↗'))
      shots.append(open)
    }
    controls.append(node('div', 'demo-meta', '操作录屏 · 26 秒 · 静音 · 示例曲库'),
      node('h4', '', '从歌单到唱盘'), list, description, shots)
  }
  muse()

  function shepherd() {
    const {stage, controls} = mount('shepherd', '牧羊犬实战与推演')
    const clips = [
      {
        file:'battle', title:'把这一局交给牧羊犬', meta:'实战节选 · 57 秒 · 加速静音',
        chapters:[
          [0, '基地建设', '基地车展开后，牧羊犬先建磁能反应炉，再放下兵营。留意右侧生产栏里移动的光标。'],
          [10, '步兵集结', '动员兵陆续走出兵营。作战光标把他们编到一起，基地光标同时继续安排生产。'],
          [20, '遇袭回防', '敌方车辆逼近基地，牧羊犬一边放置哨戒炮，一边调回部队反击。'],
          [30, '装甲出发', '镜头跟随坦克和防空履带车向前方集结点移动。顶部状态栏实时报告已有多少单位到位。'],
          [38, '正面交火', '顶部状态切到「第 1 波统一进攻」。坦克在前方交火，V3 火箭发射车从后方支援。'],
          [51, '基地反击', '第一波损失过大，牧羊犬下令重整。镜头回到基地，剩余部队正在反击来袭的灰熊坦克。']
        ]
      },
      {
        file:'shepherd', title:'开打之前，先看它怎么理解', meta:'机库预演 · 18 秒 · 无声',
        chapters:[
          [0, '开局', '先派一只警犬探路。左侧沙盘演示行动方向，右侧高亮的是战术板中对应的规则。'],
          [3.2, '主攻', '步兵、坦克和步兵车凑齐后编队出发。若编队剩余兵力不足四成，就撤回基地。'],
          [13.3, '遇袭', '部队在外时，基地突然遭到攻击。战术板切到「遇袭」，主力部队转身回防。']
        ]
      }
    ]
    const shots = [
      ['推演中', 'shepherd-live', '全息作战室同时推演的四局', '同一张战术板分别在双人图、四人图上对战简单电脑。下方显示每局的游戏时间与双方部队价值。'],
      ['四局结果', 'shepherd-summary', '四局推演的汇总与战术复盘', '本次推演 2 胜、1 负，另 1 局到 12 分钟时仍未决出胜负。那一局资产领先，却没能结束战斗。'],
      ['败局回放', 'shepherd-replay', '第四局的沙盘回放', '选中输掉的第 4 局，回到第一次丢建筑前后，看看进攻部队和基地守军分别在什么位置。']
    ]
    const modes = choices(['实战录像','机库预演','四局推演'], select, 'demo-modes')
    const meta = node('div', 'demo-meta')
    const title = node('h4')
    const content = node('div')
    const description = node('div', 'demo-copy')
    controls.append(modes.group, meta, title, content, description)
    function select(i) {
      stage.querySelector('video')?.pause()
      stage.classList.toggle('game-footage', i === 0)
      modes.mark(i)
      if (i < 2) {
        const clip = clips[i]
        meta.textContent = clip.meta
        title.textContent = clip.title
        content.replaceChildren(watch(stage, clip.file, clip.title, clip.chapters,
          k => { description.textContent = clip.chapters[k][2] }))
      } else {
        meta.textContent = '作战室实拍 · 另一次独立推演'
        title.textContent = '同一套打法，四局走向'
        const picker = choices(shots.map(s => s[0]), show)
        content.replaceChildren(picker.group)
        function show(k) {
          const [, name, alt, text] = shots[k]
          picker.mark(k)
          still(stage, name, alt)
          description.textContent = text
        }
        show(1)
      }
    }
    select(0)
  }
  shepherd()

  // Three rounds of the target-price variant. Only preset, in-browser values.
  function auction() {
    const {stage, controls} = mount('word-auction', '极限身价接龙试玩')
    const screens = [
      ['auction', '接龙拍卖场首页'], ['auction-guide', '原版接龙规则'], ['auction-modes', '原版玩法选择']
    ]
    const words = {
      zi: [['字典',80,'dian'],['紫砂壶',680,'hu'],['自行车',1280,'che']],
      dian: [['电饭煲',420,'bao'],['电脑',2400,'nao'],['电扇',120,'shan']],
      hu: [['护目镜',120,'jing'],['胡琴',920,'qin'],['户外灯',320,'deng']],
      che: [['车灯',380,'deng'],['车轮',920,'lun'],['车模',220,'mo']],
      bao: [['保温杯',360],['宝石',2500],['报纸',2]],
      nao: [['闹钟',60],['脑电仪',3500],['挠痒器',20]],
      shan: [['山地车',2600],['扇子',50],['珊瑚珠',380]],
      jing: [['镜头',2170],['颈枕',80],['净水器',2350]],
      qin: [['琴弦',90],['琴凳',470],['琴盒',1390]],
      deng: [['灯罩',90],['登山杖',280],['灯具',1340]],
      lun: [['轮胎',780],['轮滑鞋',390],['轮椅',1290]],
      mo: [['墨水',45],['模型',1490],['磨豆机',1780]]
    }
    const budget = 3000
    let next = 'zi', total = 0
    const history = []
    const result = node('div', 'demo-result')
    result.setAttribute('aria-live', 'polite')
    const buttons = node('div', 'demo-choices auction-options')
    const reset = button('重新开始', () => {
      history.length = 0
      total = 0
      next = 'zi'
      draw()
      buttons.firstChild.focus({preventScroll:true})
    }, 'demo-reset')
    const heading = node('div', 'auction-heading')
    heading.append(node('h4', '', '极限身价'), reset)
    controls.append(node('div', 'demo-meta', '原版截图 · 三回合试玩 · 预设估价'), heading,
      node('div', 'demo-copy', '按尾字拼音接词，声调不限。三件拍品总价越接近 ¥3,000 越好，超出即出局。'), result, buttons)
    function draw() {
      const done = history.length === 3 || total > budget
      const remaining = budget - total
      const chain = ['杯子', ...history.map(w => w[0])].join(' → ')
      const last = history.at(-1)
      const tip = !done ? '接「' + next + '」' :
        remaining < 0 ? '超出 ¥' + (-remaining) + '，出局' :
        remaining === 0 ? '正好命中！' : '距目标差 ¥' + remaining
      result.replaceChildren(node('div', 'auction-chain', chain),
        node('div', 'auction-tally', (last ? last[0] + ' +¥' + last[1] + ' · ' : '') + '总价 ¥' + total + ' · ' + tip))
      still(stage, ...screens[Math.min(history.length, 2)])
      buttons.replaceChildren()
      reset.disabled = !last
      if (done) {
        const again = button('再来一局', () => reset.click())
        buttons.append(again)
        again.focus({preventScroll:true})
        return
      }
      for (const word of words[next]) {
        buttons.append(button(word[0], () => {
          history.push(word)
          total += word[1]
          next = word[2]
          draw()
        }))
      }
      if (last) buttons.firstChild.focus({preventScroll:true})
    }
    draw()
  }
  auction()
})()
