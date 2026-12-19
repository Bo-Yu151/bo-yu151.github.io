(() => {
  const t = (zh, en) => document.documentElement.lang === 'en' ? en : zh
  function asset(name, ext = 'webp') {
    const path = 'media/' + name + '.' + ext
    if (name.startsWith('ward-')) return path + '?v=ward-ui'
    if (name.startsWith('muse')) return path + '?v=conversation'
    return path
  }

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
    project.querySelector('.points').before(demo)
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
  caption.id = 'demo-caption'
  dialog.setAttribute('aria-labelledby', caption.id)
  function fit() {
    viewer.classList.remove('actual')
    size.textContent = t('原始大小', 'Actual size')
    viewer.scrollTo(0, 0)
  }
  const size = button(t('原始大小', 'Actual size'), () => {
    if (viewer.classList.contains('actual')) return fit()
    viewer.classList.add('actual')
    size.textContent = t('适应窗口', 'Fit to window')
    viewer.scrollLeft = (viewer.scrollWidth - viewer.clientWidth) / 2
    viewer.scrollTop = (viewer.scrollHeight - viewer.clientHeight) / 2
  })
  viewer.append(zoom)
  toolbar.append(caption, size, button(t('关闭', 'Close'), () => dialog.close()))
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
    open.setAttribute('aria-label', t('放大查看', 'Enlarge ') + description)
    open.append(image, node('span', 'demo-expand', t('放大 ↗', 'Zoom ↗')))
    stage.replaceChildren(open)
  }

  function watch(stage, name, label, chapters, onTime) {
    const video = node('video')
    video.playsInline = true
    video.preload = 'none'
    video.setAttribute('aria-label', label)
    const cover = button('', () => jump(0), 'demo-cover')
    cover.setAttribute('aria-label', t('播放', 'Play ') + label)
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
        const link = node('a', 'demo-fallback', t('打开原视频 ↗', 'Open video ↗'))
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
    [t('调查入口', 'Search'), 'holmes-entry', t('侦探猫的调查输入框', 'Research prompt in the detective cat interface'), t('输入“调查乔布斯”，从人物的生平、合作关系和作品三个方向整理线索。点「人物卷宗」看调查结果。', '“Research Steve Jobs” opens three lines of inquiry into his life, collaborators and work. Choose Dossier to see the results.')],
    [t('人物卷宗', 'Dossier'), 'holmes-case', t('乔布斯人物卷宗全图', 'Full dossier on Steve Jobs'), t('人物卡放在画布中央。左侧是合作伙伴和家人，右侧是关键事件，底部的年份串起了整个调查。', 'Jobs sits at the center of the canvas. Family and colleagues are on the left, key events on the right. The years along the bottom connect the investigation.')],
    [t('人物关系', 'People'), 'holmes-people', t('人物关系图的分镜讲解', 'Guided view of relationships in the dossier'), t('切到讲解模式，镜头停在乔布斯与沃兹尼亚克等人的连线上。字幕和下面的进度点对应同一段讲解。', 'The guided view pauses on connections between Jobs, Steve Wozniak and others. The subtitles and progress markers follow the same narration.')],
    [t('事件时间线', 'Timeline'), 'holmes-timeline', t('按时间排列的事件卡片', 'Event cards in chronological order'), t('时间线把散落的事件排到同一根轴上。沿年份定位到一张卡片，就能把当年的产品和公司变化放在一起读。', 'The timeline puts events on a shared axis. Pick a year to see how product releases lined up with changes at the company.')],
    [t('行情调查', 'Markets'), 'holmes-stock', t('伊顿公司的历史行情快照', 'Archived price chart for Eaton'), t('换一个调查对象，先从伊顿公司的历史行情中选一段波动，再对照同期财报与新闻。图中为存档数据。', 'A separate case starts with a move in Eaton’s share price. Compare the selected period with earnings reports and news from the same dates. This view uses archived data.')]
  ], t('从一个问题到一份卷宗', 'From question to dossier'), t('界面实拍 · 5 个视图', '5 screenshots · Chinese interface'))

  gallery('ward', [
    [t('值班首页', 'Overview'), 'ward-home', t('词鉴值班室列出需要复核的肠粉和核电站', 'WARD lists two entries for review, rice noodle rolls and a nuclear power plant'), t('“肠粉”多次被拒，“核电站”却按空厂房计价。词鉴把这两条记录列在首页，点开就能查原因。', 'The game repeatedly rejected “rice noodle rolls” and priced a nuclear power plant as an empty factory. WARD flags both entries for review.')],
    [t('查报价', 'Price'), 'ward-lookup', t('词鉴查出核电站按空厂房计价', 'WARD traces a power plant valuation to the price of an empty factory building'), t('“核电站怎么只值 50 万？”示例词库把它归到了厂房。词鉴调出原始记录，发现这个报价只算一间空厂房，没算土地和设备。', 'Why only 500,000 for a nuclear power plant? WARD traces the quote to an empty factory building. The sample price excludes land and equipment.')],
    [t('追问影响', 'Impact'), 'ward-effect', t('词鉴列出与核电站共用价格的词条', 'Entries that share the factory price'), t('接着问“改了会影响谁？”词鉴沿用上一个问题里的核电站，找出共用价格的厂房、汽车工厂和纺织厂。', '“What else would change?” WARD remembers the power plant and lists three entries sharing that price, including a car factory and a textile mill.')],
    [t('人工决定', 'Decision'), 'ward-note', t('在词鉴的人工决定表单中填写核电站的处理意见', 'Recording a review decision for the power plant'), t('维护者在「人工决定」里写下“为核电站单独建词条，保留其他厂房的价格”。保存后可以查回这条意见，游戏里的报价保持不变。', 'A reviewer proposes a separate entry for the plant. WARD can retrieve that note on the next visit. The game price stays unchanged pending review.')],
    [t('安全巡检', 'Monitoring'), 'ward-health', t('词鉴的站外巡检结果和站内服务错误告警', 'External checks and a server error alert in WARD'), t('这次本地演练中，首页和健康接口都能访问，游戏服务却接连报错。词鉴把站外巡检结果和站内告警放在一起，方便对照。', 'In this local simulation, the home page and health endpoint respond while the game logs a burst of errors. WARD shows both sets of observations together.')],
    [t('恢复记录', 'Recovery'), 'ward-timeline', t('同一告警的触发和解除记录', 'Timeline of the same alert opening and clearing'), t('“今天网站告警有什么变化？”词鉴列出触发和解除的时间。解除说明当前已不满足告警条件，根因还要继续查。', '“What changed today?” WARD shows when the alert opened and cleared. The current error rate has fallen below the threshold. The cause still needs investigation.')]
  ], t('词鉴值班室', 'Inside WARD'), t('本地界面实拍 · 示例数据', 'Local build · Sample data'))

  function muse() {
    const {stage, controls} = mount('muse', t('Muse 黑胶点唱机使用演示', 'Muse record player demo'))
    const chapters = [
      [0, t('说心情', 'Mood'), t('“我好累啊。”Muse 排出 20 首适合休息的歌，先放林俊杰的《她说》。唱机取出第一张唱片，小臂开始整理后面的歌。', '“I’m exhausted.” Muse queues 20 songs to unwind to, starting with JJ Lin’s “She Says.” One arm lifts the first record while the other arranges the rest.')],
      [13, t('换歌手', 'Artist'), t('“我想听王力宏。”Muse 重新选出 10 首歌，从《依然爱你》开始。唱机收回上一张唱片，换上新碟。', '“I want to hear Leehom Wang.” Muse builds a ten-song selection and the player swaps records to start “Still in Love with You.”')],
      [27, t('点单曲', 'Song'), t('“我想听火力全开。”这次 Muse 直接找出王力宏的《火力全开》，把单曲交给唱机。机械臂换好唱片，唱针落下，歌曲开始播放。', '“Play Huo Li Quan Kai.” Muse finds the requested track by Leehom Wang and sends it straight to the player. The arm changes the record and the needle drops.')]
    ]
    const description = node('div', 'demo-copy')
    const list = watch(stage, 'muse', t('Muse 黑胶点唱机，从三轮对话选曲到机械臂换碟，静音录屏', 'Silent recording of Muse, from three typed requests to a change of record'),
      chapters, i => { description.textContent = chapters[i][2] })
    const shots = node('div', 'muse-shots')
    for (const [name, label, alt] of [
      ['muse-playlist', t('歌单', 'Playlist'), t('王力宏精选歌单，前三首是《依然爱你》《唯一》和《心中的日月》', 'The first three tracks in the Leehom Wang selection')],
      ['muse-pickup', t('取碟', 'Pickup'), t('机械臂为王力宏精选歌单取出《依然爱你》', 'The arm lifts a record from the Leehom Wang selection')]
    ]) {
      const image = node('img')
      image.loading = 'lazy'
      image.alt = ''
      image.src = asset(name)
      const open = button('', () => {
        stage.querySelector('video')?.pause()
        expandImage(image.src, alt)
      })
      open.setAttribute('aria-label', t('放大查看', 'Enlarge ') + label)
      open.append(image, node('span', '', label + ' ↗'))
      shots.append(open)
    }
    controls.append(node('div', 'demo-meta', t('42 秒 · 静音 · 示例曲库 · 等待已加速', '42 s · Silent · Sample library · Waits shortened')),
      node('h4', '', t('三句话，唱机换了三张碟', 'Three requests, three records')), list, description, shots)
  }
  muse()

  function shepherd() {
    const {stage, controls} = mount('shepherd', t('牧羊犬实战与推演', 'Shepherd gameplay and simulations'))
    const clips = [
      {
        file:'battle', title:t('把这一局交给牧羊犬', 'Shepherd plays a match'), meta:t('实战节选 · 57 秒 · 加速静音', '57 s · Sped up · Silent'),
        chapters:[
          [0, t('基地建设', 'Build'), t('基地车展开后，牧羊犬先建磁能反应炉，再放下兵营。留意右侧生产栏里移动的光标。', 'Once the construction vehicle deploys, Shepherd builds a Tesla reactor and then a barracks. Watch the cursor in the production panel on the right.')],
          [10, t('步兵集结', 'Rally'), t('动员兵陆续走出兵营。作战光标把他们编到一起，基地光标同时继续安排生产。', 'Conscripts file out of the barracks. One cursor groups them into a squad while the other keeps production going at the base.')],
          [20, t('遇袭回防', 'Defend'), t('敌方车辆逼近基地，牧羊犬一边放置哨戒炮，一边调回部队反击。', 'Enemy vehicles approach. Shepherd places a sentry gun and calls troops back to counterattack.')],
          [30, t('装甲出发', 'Advance'), t('镜头跟随坦克和防空履带车向前方集结点移动。顶部状态栏实时报告已有多少单位到位。', 'Follow the tanks and flak tracks to the rally point. The status bar shows how many units have arrived.')],
          [38, t('正面交火', 'Engage'), t('顶部状态切到「第 1 波统一进攻」。坦克在前方交火，V3 火箭发射车从后方支援。', 'The first coordinated attack begins. Tanks engage at the front while V3 rocket launchers fire from behind the line.')],
          [51, t('基地反击', 'Regroup'), t('第一波损失过大，牧羊犬下令重整。镜头回到基地，剩余部队正在反击来袭的灰熊坦克。', 'After heavy losses, Shepherd orders the first wave to regroup. Back at base, the remaining troops fight off incoming Grizzly tanks.')]
        ]
      },
      {
        file:'shepherd', title:t('开打之前，先看它怎么理解', 'How Shepherd reads the plan'), meta:t('机库预演 · 18 秒 · 无声', '18 s · Hangar preview · Silent'),
        chapters:[
          [0, t('开局', 'Opening'), t('先派一只警犬探路。左侧沙盘演示行动方向，右侧高亮的是战术板中对应的规则。', 'A dog scouts ahead. The map on the left shows its route while the tactics board highlights the matching rule on the right.')],
          [3.2, t('主攻', 'Attack'), t('步兵、坦克和步兵车凑齐后编队出发。若编队剩余兵力不足四成，就撤回基地。', 'Infantry, tanks and transports move out together. The group retreats if its remaining strength drops below 40%.')],
          [13.3, t('遇袭', 'Under fire'), t('部队在外时，基地突然遭到攻击。战术板切到「遇袭」，主力部队转身回防。', 'With the army away, the base comes under attack. The board switches to its defensive rule and the main force turns back.')]
        ]
      }
    ]
    const shots = [
      [t('推演中', 'In progress'), 'shepherd-live', t('全息作战室同时推演的四局', 'Four simulations running in the war room'), t('同一张战术板分别在双人图、四人图上对战简单电脑。下方显示每局的游戏时间与双方部队价值。', 'The same tactic faces an easy opponent on two- and four-player maps. Each panel tracks game time and the value of both armies.')],
      [t('四局结果', 'Results'), 'shepherd-summary', t('四局推演的汇总与战术复盘', 'Results and tactical review for four matches'), t('本次推演 2 胜、1 负，另 1 局到 12 分钟时仍未决出胜负。那一局资产领先，却没能结束战斗。', 'Two wins and one loss. One match was still undecided at 12 minutes despite a lead in asset value.')],
      [t('败局回放', 'Replay'), 'shepherd-replay', t('第四局的沙盘回放', 'Tactical map replay of game four'), t('选中输掉的第 4 局，回到第一次丢建筑前后，看看进攻部队和基地守军分别在什么位置。', 'In the loss in game four, rewind to the first building lost. Compare the positions of the attacking force and the defenders back at base.')]
    ]
    const modes = choices([t('实战录像', 'Match'),t('机库预演', 'Hangar'),t('四局推演', 'Simulations')], select, 'demo-modes')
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
        meta.textContent = t('作战室实拍 · 另一次独立推演', 'War room · Separate simulation')
        title.textContent = t('同一套打法，四局走向', 'One plan, four games')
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

  function auctionGallery() {
    const {stage, controls} = mount('word-auction', t('《挥金如土》游戏截图', 'Word Auction screenshots'))
    const screens = [
      [t('游戏首页', 'Home'), 'auction', t('《挥金如土》主界面', 'Word Auction main menu')],
      [t('接龙规则', 'Rules'), 'auction-guide', t('词尾的读音决定下一手能接什么，声调不限。', 'The last syllable of a Chinese word sets the first syllable of the next entry. Tones can differ.')],
      [t('玩法选择', 'Modes'), 'auction-modes', t('可以挑战人机、同屏轮流出词，或和朋友开线上房间。', 'Play against the computer, take turns on one screen or open a private room online.')],
      [t('开局设置', 'Setup'), 'auction-setup', t('单人挑战，标准难度，每人 5 轮，每手 30 秒。', 'Solo challenge on standard difficulty. Each player has five turns and 30 seconds per move.')],
      [t('接词输入', 'Word entry'), 'auction-turn', t('对手出了「鸡腿」，用同音的「推」接出「推土机」。', 'The opponent plays “jītuǐ” (chicken leg). Reply with “tuītǔjī” (bulldozer), matching the syllable “tui” across tones.')],
      [t('拍品估价', 'Valuation'), 'auction-price', t('这一手「推土机」的游戏估价为 50 万，计入本局总价。', 'The model values the bulldozer at 500,000 in game currency and adds it to the running total.')],
      [t('拍卖记录', 'Ledger'), 'auction-ledger', t('左侧汇总双方的拍品和总价，右侧按出手顺序记录每笔成交。', 'The left panel shows each player’s items and total. The right lists sales in the order they happened.')],
      [t('胜负结算', 'Results'), 'auction-result', t('五轮结束，按总价判定胜负，并列出本局新解锁的成就。', 'After five rounds, total value determines the winner. Newly unlocked achievements appear alongside the result.')],
      [t('常客名录', 'Regulars'), 'auction-guests', t('每位常客有自己的偏好，到场时会影响不同类别拍品的估价。', 'Each returning guest has preferences that change the prices of certain categories of items.')]
    ]
    const label = node('div', 'demo-meta')
    const detail = node('div', 'demo-copy')
    detail.setAttribute('aria-live', 'polite')
    const picker = choices(screens.map(s => s[0]), select, 'auction-shots')
    screens.forEach(([title, file], i) => {
      const thumb = node('img')
      thumb.alt = ''
      thumb.loading = 'lazy'
      thumb.src = asset(file)
      const target = picker.group.children[i]
      target.setAttribute('aria-label', title)
      target.title = title
      target.replaceChildren(thumb)
    })
    controls.append(label, picker.group, detail)
    function select(i) {
      const [title, file, text] = screens[i]
      picker.mark(i)
      still(stage, file, title + ' · ' + text)
      label.textContent = t('《挥金如土》实拍 · ', 'Word Auction · ') + title
      detail.textContent = text
    }
    select(5)
  }
  auctionGallery()
})()
