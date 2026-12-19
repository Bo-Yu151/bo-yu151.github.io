export const profile = {
  name: '于博',
  english: 'Bo Yu',
  headline: 'LLM Agents｜Agent Runtime｜Evaluation｜Agent Memory',
  github: 'Bo-Yu151',
  domain: 'bo-yu151.github.io',
  year: '2026',
  intro: [
    ['Learning', 'I start by reproducing a result, then look at what the baseline misses. While tracing transactions, I began to wonder which accounts we overlook when we follow just one path.'],
    ['Engineering', 'I build agents whose decisions I can check. In a strategy game, I trace an order back to the tactic that issued it and check the game state to see what actually happened.']
  ],
  tags: ['Agent Harness', 'Voice Interaction', 'Graph Search', 'Agent Evaluation', 'Memory & Learning'],
  skills: [
    ['智能体开发', '用 Python 和 JavaScript 开发桌面语音助手、调研工具和游戏智能体。通过 MCP 接入桌面工具，使用 vLLM 部署本地推理服务。'],
    ['实验与评测', '复现基线，在同种子对局中比较策略，通过消融实验、执行回执与状态回放定位失败原因。'],
    ['数据与系统', '使用 NetworkX 和 Neo4j 分析交易图，通过 FastAPI 回传任务进度，用 Node.js 和 Cloudflare Workers 开发多人应用与数据服务。']
  ]
}

export const education = [
  ['莫纳什大学', '人工智能专业 · 硕士研究生', '2025.02 - 2026.12'],
  ['曼彻斯特大学', '计算机科学专业 · 学士学位', '2021.09 - 2024.07']
]

export const internship = {
  lab: '浙江大学 Blockchain 实验室',
  position: '研究助理（实习）',
  dates: '2025.12 - 至今',
  details: [
    ['链上智能体研究', '参与实验室的链上智能体与大模型研究，负责智能体开发与迭代，参与研究数据构建和模型训练。使用 vLLM 在本地部署推理服务，与团队共同评估模型在链上调查任务中的表现。'],
    ['XBlockFlow 项目负责人', '在复现 XBlockFlow 资金追踪算法时，发现只沿一条路径调查容易漏掉小额中转账户。由此提出多分支调查方案，独立立项并主导算法设计、系统开发与实验评估。'],
    ['对照实验与论文', '在公开链上数据集上对比单轨迹与多分支调查结果，按案件复核候选账户和交易路径。多分支方案在两组开发样本上的账户识别 F1 均高于单轨迹基线。论文投稿中。']
  ]
}

export const projects = [
  {
    id: 'xblockflow', name: 'XBlockFlow', title: '多链路调查与自主判断智能体',
    stack: ['Python', 'NetworkX', 'Neo4j', 'DeepSeek'],
    summary: '一笔资金分散到多个账户后，下一步该追哪条路径？从种子地址出发，让大模型沿不同分支调查，再依据交易证据筛选可疑账户。',
    details: [
      ['多分支追踪', '将路径扩展与账户筛选拆成两个阶段。大模型为同一案件生成多组追踪配置，各分支独立探索交易图，保留实际经过的地址、交易记录和停止原因。'],
      ['跨分支判断', '不同路径可能指向同一批账户。对各分支的非空候选名单计算平均 Dice 相似度，选出与其他分支共识最高的一组，同时保留可回查的交易路径。'],
      ['基线评测', '在 CryptoFlowBench 和 AMLGuard 衍生的两组开发样本上分别运行五轮。与单轨迹基线相比，多分支方案的账户级宏平均 F1 分别从 0.327 提高到 0.427、从 0.468 提高到 0.527。']
    ]
  },
  {
    id: 'edith', name: '伊迪丝', title: 'Windows 桌面语音智能体',
    stack: ['Python', 'SenseVoice', 'MCP', 'DeepSeek Harness'],
    summary: '独立开发常驻 Windows 的语音助手。用户用同一个语音入口发出本地指令，或交给智能体读屏、操作应用并播报结果。',
    details: [
      ['语音识别与任务分流', '通过 VAD 切分语音，结合 SenseVoice 本地转写和 CAM++ 声纹识别。高频指令由本地规则直接处理，需要理解屏幕内容的任务交给 DeepSeek Harness 规划。'],
      ['桌面工具与授权', '通过 MCP 接入截图、键鼠与应用工具，在控制面板逐步回显执行进度。遇到需要授权的操作时暂停执行，通过语音和弹窗请求确认。'],
      ['并发调度与中断', '为任务分配独立的 Worker 进程并维护预热池。后台任务可以并发，涉及鼠标和键盘的操作通过 GUI Lease 互斥执行，用户可以用语音单独中止某项任务。']
    ]
  },
  {
    id: 'shepherd', name: '牧羊犬', title: '实时策略游戏 Agent 与评测',
    stack: ['JavaScript', 'Node.js', 'RA2WEB', 'Chrono Divide'],
    summary: '让玩家在对局中用自然语言修改战术。智能体把指令转成引擎动作，检查建造、生产、侦察和作战任务是否完成。',
    details: [
      ['战术编译', '以共享 Schema 约束模型对战术板的修改。每张战术卡记录触发条件、动作参数和完成判据，校验引擎能力与参数后，局内即可启用新版本。'],
      ['动作回执', '发出指令后读取引擎状态，核对预期变化是否发生。将回执关联到战术卡 ID 和版本，支持玩家在局中接管，赛后逐步回查策略在哪一步偏离预期。'],
      ['同种子评测', '搭建无头对局环境，固定地图、阵营和随机种子，批量比较不同经济策略。在新引擎的 32 局固定评测中，调整矿车配置后，胜局从 17 局增至 20 局。']
    ]
  },
  {
    id: 'holmes', name: 'Holmes', title: '福尔摩斯 · AI 调研与证据工作台',
    stack: ['Python', 'FastAPI', 'OpenAI', 'SerpAPI'],
    summary: '围绕人物和金融事件组织跨来源调研。用户可以从报告中的一条判断回到对应的新闻、财报和事件时间线。',
    details: [
      ['多阶段调研', '将调研流程拆为规划、检索、复核、证据归集和报告生成五个阶段。Planner 拆分问题，Executor 联网检索，Judge 核对结果，再将证据交给后续环节整理。'],
      ['证据归集', '通过 FastAPI 实时回传调查进度，按线索保存原始链接、发布日期与引用内容，关联 Twelve Data 行情、SEC EDGAR 财报和 SerpAPI 新闻。'],
      ['金融事件聚类', '为避免同一事件被多篇报道重复计入，在新闻标题向量的余弦距离上叠加日期惩罚，用平均链接层次聚类归并报道。每组报道共用事件 ID，保留各自的来源。']
    ]
  },
  {
    id: 'touditai', name: '投递台', title: '岗位驱动的求职工作台',
    stack: ['JavaScript', 'Cloudflare Workers', 'D1', 'R2'],
    summary: '以岗位为索引，把职位描述、简历改写、浏览器填表与最终提交版本保存在一起，方便回查每次投递使用的材料。',
    details: [
      ['岗位采集', '将不同招聘来源的职位整理成统一的岗位记录。一次接入核验中，从京东招聘获取并去重 236 条职位，其中应届生岗位 132 条、实习岗位 104 条。'],
      ['简历事实校验', '改写建议必须匹配履历原句，单独核对新增数字，信息不足时向用户追问。用户确认后再写入岗位草稿，保留基础履历与实际提交版本。'],
      ['多端版本一致性', '按账号隔离工作区，先将不可变快照写入 R2，再按版本号有条件地更新 D1 索引。发生版本冲突时备份本地草稿并刷新远端版本，避免覆盖其他设备上的修改。']
    ]
  },
  {
    id: 'word-auction', name: '接龙拍卖场', title: 'LLM 估价与在线多人游戏',
    stack: ['Node.js', 'DeepSeek', 'GitHub Actions'],
    summary: '把大模型估价引入词语接龙。玩家轮流出词，DeepSeek 为每个词给出游戏内价格，系统按回合累计得分。',
    details: [
      ['多人回合与计分', '支持单人、同屏和 2 至 8 人好友房。通过提交 ID、对局版本和 gameId 识别重试请求，避免同一次出词被重复计分，或已结束的对局再次结算。'],
      ['房间恢复', '按房间保存对局快照。玩家掉线重连或服务重启后，从最近保存的回合恢复游戏状态，继续未完成的对局。'],
      ['推理预算', '统一通过 ModelGuard 检查并发、队列长度、请求速率与每日 Token 预算。复用审核词库和估价缓存，按局记录实际 Token 用量、耗时与缓存命中情况。']
    ]
  },
  {
    id: 'subconscious-ai', name: '潜意识 AI', title: '智能体记忆与恢复机制实验',
    stack: ['Python', 'Node.js', 'RaidWorld', 'Chrono Divide'],
    summary: '智能体经历一次失败后，能否记住真正的风险，同时避免把相似的安全情境也判为危险？围绕这个问题设计记忆机制和对照实验。',
    details: [
      ['记忆门控与回写', '在决策时用门控机制筛选相关的失败记忆，局后离线整合经验，再将整理后的记忆写回，分别观察即时干预和跨局记忆的影响。'],
      ['消融实验', '在 RaidWorld 简化仿真中对每组重复 30 次，记录误报率和风险区分能力。单独启用门控时误报增多，完整机制在两个主要指标上与基线的差异均未达到统计显著。'],
      ['对局预实验', '在 Chrono Divide 上完成 5 组、共 1,020 局无头对局预实验，发现原先的对手设置与恢复指标难以判断智能体是否从失败中恢复。']
    ]
  },
  {
    id: 'muse', name: 'Muse', title: '语音交互与音乐推荐原型',
    stack: ['Python', 'Vite', 'three.js', 'OpenAI'],
    summary: '用户描述想听歌的心情、场景或偏好，Muse 从个人收藏中重新编排播放队列，直接开始播放。',
    details: [
      ['个人曲库', '支持导入哔哩哔哩收藏和网易云音乐歌单，缓存歌曲标签，供后续检索和本地排序复用。'],
      ['语音选曲', '将开放式语音请求解析成结构化条件，结合曲库中已有的标签匹配候选歌曲，在本地排序后更新播放队列。'],
      ['三维播放界面', '将播放状态绑定到 three.js 场景中的唱片环、机械臂和转盘。切换场景时保留当前歌曲、播放进度和后续队列。']
    ]
  }
]
